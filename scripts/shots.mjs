import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const base = process.env.URL ?? 'http://127.0.0.1:4173'
const outDir = resolve(process.env.SHOTS_DIR ?? 'screenshots/ajustes-galeria-sobre/finais')
await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const sizes = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
]
const errors = []
const results = []
try {
  for (const size of sizes) {
    for (const colorScheme of ['light', 'dark']) {
      const name = size.name + '-' + colorScheme
      const context = await browser.newContext({
        viewport: size,
        colorScheme,
        reducedMotion: 'reduce',
      })
      const page = await context.newPage()
      page.setDefaultTimeout(10000)
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
      })
      await page.goto(base, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.locator('.index__row').count(), 8)
      assert.equal(await page.locator('.testimonios').count(), 0)
      assert.equal(await page.locator('.whatsapp-float').count(), 1)
      assert.equal(await page.locator('.whatsapp-float').isVisible(), false)
      assert.equal(await page.locator('button[aria-label*="modo"]').count(), 1)
      const originalTheme = await page.locator('html').getAttribute('data-theme')
      assert.equal(originalTheme, colorScheme)
      assert.equal(await page.evaluate(() => localStorage.getItem('theme')), null)
      // Sem escolha explícita, mudanças na preferência do sistema devem ser acompanhadas.
      const opposite = colorScheme === 'dark' ? 'light' : 'dark'
      await page.emulateMedia({ colorScheme: opposite })
      await page.waitForFunction(
        (value) => document.documentElement.dataset.theme === value,
        opposite,
      )
      await page.emulateMedia({ colorScheme })
      await page.waitForFunction(
        (value) => document.documentElement.dataset.theme === value,
        colorScheme,
      )
      const toggle = page.locator('.theme-toggle')
      await toggle.click()
      assert.equal(await page.evaluate(() => localStorage.getItem('theme')), opposite)
      await page.reload({ waitUntil: 'networkidle' })
      assert.equal(await page.locator('html').getAttribute('data-theme'), opposite)
      await page.emulateMedia({ colorScheme: opposite })
      await page.locator('.theme-toggle').click()
      assert.equal(await page.locator('html').getAttribute('data-theme'), colorScheme)
      await page.reload({ waitUntil: 'networkidle' })
      // A captura integral precisa incluir as imagens que carregam ao se aproximar da tela.
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded()
        await image.evaluate((element) => element.decode())
      }
      await page.evaluate(() => scrollTo(0, 0))
      await page.waitForFunction(
        () => getComputedStyle(document.querySelector('.whatsapp-float')).display === 'none',
      )
      assert.equal(await page.locator('.hero__photo').getAttribute('fetchpriority'), 'high')
      assert.equal(await page.locator('#obras figure').count(), 3)
      assert.equal(await page.locator('#obras img[loading="lazy"]').count(), 3)
      assert.equal(await page.locator('#sobre img[loading="lazy"]').count(), 1)
      const photos = await page.locator('main img').evaluateAll((images) =>
        images.map((image) => ({
          src: image.currentSrc,
          alt: image.alt,
          width: image.width,
          height: image.height,
          naturalWidth: image.naturalWidth,
          naturalHeight: image.naturalHeight,
          reservedWidth: Number(image.getAttribute('width')),
          reservedHeight: Number(image.getAttribute('height')),
          fit: getComputedStyle(image).objectFit,
        })),
      )
      for (const photo of photos) {
        assert.ok(photo.alt.length > 10, 'Descrição da fotografia ausente')
        assert.ok(photo.reservedWidth > 0 && photo.reservedHeight > 0, 'Dimensões não reservadas')
        if (photo.fit !== 'cover')
          assert.ok(
            Math.abs(photo.width / photo.height - photo.naturalWidth / photo.naturalHeight) < 0.01,
            'Fotografia distorcida: ' + photo.src,
          )
      }
      const gallery = page.locator('.works__gallery')
      const imageHeights = await gallery
        .locator('img')
        .evaluateAll((images) => images.map((image) => image.getBoundingClientRect().height))
      assert.ok(Math.max(...imageHeights) - Math.min(...imageHeights) < 1, 'Galeria desalinhada')
      const logoBackground = await page
        .locator('.header .brand')
        .evaluate((el) => getComputedStyle(el).backgroundColor)
      assert.equal(logoBackground, 'rgba(0, 0, 0, 0)', 'Fundo adicionado ao logotipo')
      const portrait = await page.locator('.about__portrait img').evaluate((el) => {
        const box = el.getBoundingClientRect()
        const section = el.closest('section').getBoundingClientRect()
        return {
          height: box.height,
          bottom: box.bottom,
          sectionBottom: section.bottom,
          background: getComputedStyle(el).backgroundColor,
        }
      })
      if (size.name === 'desktop')
        assert.ok(
          portrait.height >= 300 && portrait.height <= 380,
          'Altura do profissional fora da composição',
        )
      assert.ok(
        Math.abs(portrait.bottom - portrait.sectionBottom) < 1,
        'Profissional flutuando acima da base',
      )
      assert.equal(portrait.background, 'rgba(0, 0, 0, 0)')
      assert.equal(await page.locator('.works__number').count(), 0)
      const composition = await page.locator('#obras').evaluate((el) => {
        const gallery = el.querySelector('.works__gallery')
        const heading = el.querySelector('.section-head').getBoundingClientRect()
        const box = gallery.getBoundingClientRect()
        const images = [...gallery.querySelectorAll('img')].map((img) =>
          img.getBoundingClientRect(),
        )
        return {
          titleBottom: heading.bottom,
          galleryTop: box.top,
          width: box.width,
          scrollWidth: gallery.scrollWidth,
          images: images.map((img) => ({ left: img.left, right: img.right, width: img.width })),
        }
      })
      assert.ok(
        composition.titleBottom <= composition.galleryTop,
        'Cabeçalho não está acima das fotos',
      )
      assert.ok(composition.scrollWidth <= composition.width + 1, 'Galeria com rolagem lateral')
      if (size.name !== 'mobile') {
        const widths = composition.images.map((img) => img.width)
        assert.ok(
          Math.max(...widths) - Math.min(...widths) < 1,
          'Fotografias com larguras inconsistentes',
        )
        assert.ok(
          Math.abs(
            composition.images.at(-1).right - composition.images[0].left - composition.width,
          ) < 1,
          'Galeria não ocupa toda a largura',
        )
      }
      const sectionSizes = await page
        .locator('#top,#obras,#sobre')
        .evaluateAll((els) =>
          els.map((el) => ({ id: el.id, height: el.getBoundingClientRect().height })),
        )
      const layout = await page.evaluate(() => ({
        viewport: innerWidth,
        width: document.documentElement.scrollWidth,
        background: getComputedStyle(document.body).backgroundColor,
        brokenImages: [...document.images].filter((image) => !image.complete || !image.naturalWidth)
          .length,
        brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
          .filter((link) => !document.getElementById(link.hash.slice(1)))
          .map((link) => link.hash),
        sections: [...document.querySelectorAll('main > section, .header')].map((element) => ({
          name: element.id || element.className,
          background: getComputedStyle(element).backgroundColor,
        })),
      }))
      assert.ok(layout.width <= layout.viewport, JSON.stringify(layout))
      assert.equal(
        layout.background,
        colorScheme === 'light' ? 'rgb(246, 245, 238)' : 'rgb(25, 27, 22)',
      )
      assert.equal(layout.brokenImages, 0)
      assert.deepEqual(layout.brokenAnchors, [])
      assert.equal(await page.locator('#contato a[href^="https://wa.me/554799587856"]').count(), 1)
      assert.equal(
        await page.locator('#contato a[href="mailto:cacolamin2009@gmail.com"]').count(),
        1,
      )
      assert.equal(await page.locator('#contato a[href="tel:+554799587856"]').count(), 1)

      // Contraste de texto e fundo efetivo, inclusive em superfícies alternadas e no rodapé.
      const contrastFailures = await page.evaluate(() => {
        const rgba = (color) => {
          const values = color.match(/[0-9.]+/g).map(Number)
          if (color.startsWith('color(srgb'))
            values.splice(0, 3, ...values.slice(0, 3).map((v) => v * 255))
          return [...values.slice(0, 3), values[3] ?? 1]
        }
        const backgroundOf = (element) => {
          const ancestors = []
          for (let parent = element; parent; parent = parent.parentElement)
            ancestors.unshift(parent)
          return ancestors.reduce(
            (background, ancestor) => {
              const color = rgba(getComputedStyle(ancestor).backgroundColor)
              return background.map((v, i) => color[i] * color[3] + v * (1 - color[3]))
            },
            [255, 255, 255],
          )
        }
        const luminance = (color) =>
          color
            .slice(0, 3)
            .map((v) => v / 255)
            .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
            .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
        return [...document.querySelectorAll('main *, header *, footer *')]
          .filter(
            (el) =>
              el.getClientRects().length &&
              [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim()),
          )
          .flatMap((el) => {
            const style = getComputedStyle(el)
            const foreground = luminance(rgba(style.color)),
              background = luminance(backgroundOf(el))
            const ratio =
              (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
            const large =
              parseFloat(style.fontSize) >= 24 ||
              (parseFloat(style.fontSize) >= 18.66 && Number(style.fontWeight) >= 700)
            return ratio < (large ? 3 : 4.5)
              ? [{ text: el.textContent.trim().slice(0, 60), ratio }]
              : []
          })
      })
      assert.deepEqual(contrastFailures, [], 'Contraste insuficiente')
      await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }))
      await page.waitForFunction(() => window.scrollY === 0)
      await page.screenshot({ path: resolve(outDir, name + '.png'), fullPage: true })
      await page.screenshot({ path: resolve(outDir, name + '-hero.png') })
      for (const section of ['obras', 'sobre']) {
        await page.locator('#' + section).scrollIntoViewIfNeeded()
        await page.locator('#' + section).screenshot({
          path: resolve(outDir, name + '-' + section + '.png'),
          style: '.header, .whatsapp-float { visibility: hidden !important; }',
        })
      }

      if (size.width <= 900) {
        const menu = page.locator('.burger')
        await menu.click()
        assert.equal(await menu.getAttribute('aria-expanded'), 'true')
        await page.screenshot({ path: resolve(outDir, name + '-menu.png') })
        await page.keyboard.press('Escape')
        assert.equal(await menu.getAttribute('aria-expanded'), 'false')
        assert.ok(await menu.evaluate((element) => element === document.activeElement))
        await menu.click()
        await page
          .getByRole('navigation', { name: 'Navegação principal' })
          .getByRole('link', { name: 'Serviços', exact: true })
          .click()
        assert.equal(await menu.getAttribute('aria-expanded'), 'false')
        assert.equal(new URL(page.url()).hash, '#servicos')
        const servicesTop = await page
          .locator('#servicos')
          .evaluate((element) => element.getBoundingClientRect().top)
        const headerBottom = await page
          .locator('.header')
          .evaluate((element) => element.getBoundingClientRect().bottom)
        assert.ok(servicesTop >= headerBottom, 'O Header cobre o destino da navegação')
      } else {
        await page
          .getByRole('navigation', { name: 'Navegação principal' })
          .getByRole('link', { name: 'Serviços', exact: true })
          .click()
        assert.equal(new URL(page.url()).hash, '#servicos')
        await page.waitForFunction(
          () => getComputedStyle(document.querySelector('.whatsapp-float')).display !== 'none',
        )
        const buttonBox = await page.locator('.whatsapp-float').boundingBox()
        const contentRight = await page
          .locator('#servicos .container')
          .evaluate((el) => el.getBoundingClientRect().right)
        assert.ok(buttonBox.x > contentRight, 'WhatsApp flutuante invade a coluna de conteúdo')
        await page.screenshot({ path: resolve(outDir, name + '-whatsapp.png') })
      }
      const summary = page.locator('.faq summary').first()
      await summary.focus()
      await page.keyboard.press('Enter')
      assert.ok(
        await page
          .locator('.faq details')
          .first()
          .evaluate((element) => element.open),
      )
      await page.locator('#faq').scrollIntoViewIfNeeded()
      await page.screenshot({ path: resolve(outDir, name + '-faq.png') })
      await page.locator('#contato').scrollIntoViewIfNeeded()
      if (size.width >= 1280)
        await page.waitForFunction(
          () => getComputedStyle(document.querySelector('.whatsapp-float')).display === 'none',
        )
      await page.screenshot({ path: resolve(outDir, name + '-contato.png') })
      console.log(
        name +
          ': navegação, FAQ por teclado, links, tema, persistência, contraste e layout OK; ' +
          JSON.stringify(layout),
      )
      results.push({ name, layout, sectionSizes, photos, passed: true })
      await context.close()
    }
  }
  assert.deepEqual(errors, [], 'Erros de navegador ou rede')
  await writeFile(resolve(outDir, 'validation.json'), JSON.stringify({ results, errors }, null, 2))
  console.log('Capturas finais: ' + outDir)
} finally {
  await browser.close()
}
