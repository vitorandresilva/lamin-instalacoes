<script setup>
import { contacts } from '../content'
const photos = [
  {
    name: 'cozinha',
    width: 958,
    height: 1642,
    caption: 'Iluminação na cozinha',
    alt: 'Cozinha com ilha, pontos de luz embutidos e iluminação linear no teto.',
  },
  {
    name: 'escritorio',
    width: 1024,
    height: 1536,
    caption: 'Luz no ambiente de trabalho',
    alt: 'Escritório com bancada e armários verdes, luminária no teto e abajur sobre a mesa.',
  },
  {
    name: 'lustre',
    width: 1240,
    height: 1268,
    caption: 'Lustre de cristal',
    alt: 'Lustre de cristal com esferas suspensas, visto de baixo junto a uma escada.',
  },
]
</script>

<template>
  <section id="obras" class="section works" aria-labelledby="works-title">
    <div class="container">
      <header class="section-head">
        <p class="eyebrow">Serviços em imagens</p>
        <h2 id="works-title" class="section-head__title">Ambientes e iluminação</h2>
      </header>
      <div
        class="works__gallery"
        tabindex="0"
        role="region"
        aria-label="Galeria de ambientes e iluminação"
      >
        <figure v-for="(photo, i) in photos" :key="photo.name" class="works__item">
          <img
            :src="`/images/${photo.name}-960.webp`"
            :srcset="`/images/${photo.name}-480.webp 480w, /images/${photo.name}-960.webp 960w`"
            sizes="(max-width: 700px) 210px, 260px"
            :alt="photo.alt"
            :width="photo.width"
            :height="photo.height"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span class="works__number" aria-hidden="true">{{
              String(i + 1).padStart(2, '0')
            }}</span>
            {{ photo.caption }}
          </figcaption>
        </figure>
      </div>
      <div class="works__footer">
        <p class="works__note">
          Seleção do acervo da Lamin. Algumas fotografias foram restauradas com IA.
        </p>
        <a :href="contacts.instagram" target="_blank" rel="noopener"
          >Mais trabalhos no Instagram <span aria-hidden="true">↗</span></a
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.works {
  padding-top: 0;
}
.works > .container {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: var(--sp-8);
  align-items: start;
}
.works .section-head {
  max-width: 20rem;
}
.works__gallery {
  display: flex;
  gap: var(--sp-4);
  min-width: 0;
}
.works__item {
  min-width: 0;
}
.works__item img {
  width: auto;
  max-width: none;
  height: 260px;
  background: var(--bg-soft);
}
.works__item figcaption {
  display: flex;
  gap: var(--sp-3);
  padding-top: var(--sp-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
  line-height: var(--lh-snug);
}
.works__number {
  color: var(--eyebrow);
  font-size: var(--fs-micro);
  padding-top: 0.1em;
}
.works__note {
  margin-top: 0;
  color: var(--text-dim);
  font-size: var(--fs-micro);
  max-width: 60ch;
}
.works__footer {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sp-5);
  margin-top: var(--sp-4);
}
.works__footer a {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 44px;
  font-size: var(--fs-micro);
  color: var(--text-muted);
  text-decoration: underline;
  text-underline-offset: 4px;
  flex-shrink: 0;
}
@media (max-width: 1050px) {
  .works > .container {
    display: block;
  }
  .works__item img {
    height: 240px;
  }
}
@media (max-width: 700px) {
  .works__gallery {
    gap: var(--sp-3);
    overflow-x: auto;
    padding-bottom: var(--sp-3);
  }
  .works__item {
    flex: 0 0 auto;
  }
  .works__item img {
    height: 210px;
  }
  .works__item figcaption {
    font-size: var(--fs-micro);
    max-width: 20ch;
  }
  .works__footer {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--sp-1);
  }
}
</style>
