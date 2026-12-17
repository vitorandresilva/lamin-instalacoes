<script setup>
import { contacts, hero } from '../content'
import { wa } from './icons'
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="hero__scene">
      <div class="container hero__content">
        <p class="eyebrow">Lamin Instalações Elétricas · Joinville / SC</p>
        <div class="hero__grid">
          <div class="hero__copy">
            <h1 id="hero-title">{{ hero.title }}</h1>
            <div class="hero__body">
              <p class="hero__lead">{{ hero.lead }}</p>
              <a class="btn btn--primary" :href="contacts.whatsapp" target="_blank" rel="noopener">
                <span class="icon" aria-hidden="true" v-html="wa"></span>
                Pedir orçamento
              </a>
              <p class="hero__note">Conte o que precisa. O orçamento é sem compromisso.</p>
            </div>
          </div>
        </div>
      </div>
      <figure class="hero__visual">
        <img
          class="hero__photo"
          src="/images/manutencao-1080.webp"
          srcset="
            /images/manutencao-640.webp   640w,
            /images/manutencao-1080.webp 1080w,
            /images/manutencao-1600.webp 1600w
          "
          sizes="(max-width: 700px) 100vw, (max-width: 900px) 80vw, 60vw"
          alt="Mãos de um profissional usando um multímetro em um componente elétrico."
          width="1080"
          height="720"
          fetchpriority="high"
        />
        <figcaption class="visually-hidden">Imagem ilustrativa de manutenção elétrica.</figcaption>
      </figure>
    </div>
    <div class="container">
      <div class="hero__base">
        <p>Instalação, manutenção e reforma</p>
        <a href="#servicos">Conheça os serviços <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--bg);
}
.hero__scene {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(2.5rem, 3.5vw, 3rem) var(--sp-6);
}
.hero__content {
  position: relative;
  z-index: 1;
}
.hero__grid {
  padding-top: var(--sp-5);
}
.hero__copy {
  max-width: 52%;
}
.hero__body {
  margin-top: var(--sp-5);
}
.hero__visual {
  position: absolute;
  z-index: 0;
  inset: 0 0 0 auto;
  width: 60%;
  pointer-events: none;
}
.hero__visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      var(--bg),
      color-mix(in srgb, var(--bg) 90%, transparent) 12%,
      transparent 55%
    ),
    linear-gradient(0deg, var(--bg), transparent 18%, transparent 85%, var(--bg));
}
.hero__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 62% center;
}
h1 {
  max-width: 14ch;
  font-size: var(--fs-giant);
  line-height: 1.12;
  letter-spacing: -0.035em;
}
.hero__lead {
  max-width: 40ch;
  font-size: var(--fs-lead);
  color: var(--text-muted);
  margin-bottom: var(--sp-5);
}
.hero__note {
  margin-top: var(--sp-3);
  max-width: none;
  color: var(--text-muted);
  font-size: var(--fs-small);
}
.hero__base {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sp-4);
  padding-block: var(--sp-4);
  border-top: 1px solid var(--border-strong);
  color: var(--text-muted);
  font-size: var(--fs-small);
}
.hero__base a {
  display: inline-flex;
  gap: var(--sp-5);
  align-items: center;
  min-height: 44px;
  color: var(--text);
}
.hero__base a:hover {
  text-decoration: underline;
}
@media (min-width: 701px) and (max-width: 900px) {
  .hero__scene {
    padding-bottom: 150px;
  }
  .hero__copy {
    max-width: none;
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    gap: var(--sp-7);
  }
  .hero__body {
    margin-top: 0;
  }
  .hero__visual {
    top: auto;
    width: 80%;
    height: 150px;
  }
  .hero__visual::after {
    background:
      linear-gradient(180deg, var(--bg), transparent 65%, var(--bg)),
      linear-gradient(90deg, var(--bg), transparent 35%);
  }
}
@media (max-width: 700px) {
  .hero__scene {
    padding-bottom: 128px;
  }
  .hero__copy {
    max-width: none;
  }
  .hero__visual {
    top: auto;
    width: 100%;
    height: 128px;
  }
  .hero__visual::after {
    background: linear-gradient(180deg, var(--bg), transparent 65%, var(--bg));
  }
  .hero__photo {
    object-position: 60% 52%;
  }
  h1 {
    max-width: 17ch;
  }
  .hero__lead {
    max-width: 34ch;
  }
  .hero__base {
    align-items: flex-start;
    flex-direction: column;
    gap: 0;
  }
}
</style>
