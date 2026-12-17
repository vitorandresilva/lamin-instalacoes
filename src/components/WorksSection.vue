<script setup>
import { contacts } from '../content'
const photos = [
  {
    name: 'cozinha',
    width: 958,
    height: 1642,
    caption: 'Iluminação na cozinha',
    alt: 'Cozinha com armários claros, bancada e iluminação linear no teto.',
  },
  {
    name: 'escritorio',
    width: 1024,
    height: 1536,
    caption: 'Iluminação no escritório',
    alt: 'Escritório com armários verdes e luminária quadrada no teto.',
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
      <div class="works__gallery">
        <figure v-for="photo in photos" :key="photo.name" class="works__item">
          <img
            :src="`/images/${photo.name}-960.webp`"
            :srcset="`/images/${photo.name}-480.webp 480w, /images/${photo.name}-960.webp 960w`"
            sizes="(max-width: 700px) calc(100vw - 2.5rem), (max-width: 1160px) 30vw, 350px"
            :alt="photo.alt"
            :width="photo.width"
            :height="photo.height"
            loading="lazy"
            decoding="async"
          />
          <figcaption>{{ photo.caption }}</figcaption>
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
.works__gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--sp-5);
}
.works__item {
  min-width: 0;
}
.works__item img {
  width: 100%;
  height: clamp(220px, 26vw, 330px);
  object-fit: cover;
  background: var(--bg-soft);
}
.works__item:first-child img {
  object-position: center 24%;
}
.works__item:nth-child(2) img {
  object-position: center top;
}
.works__item:nth-child(3) img {
  object-position: center 20%;
}
.works__item figcaption {
  padding-top: var(--sp-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
  line-height: var(--lh-snug);
}
.works__note {
  margin-top: 0;
  color: var(--text-dim);
  font-size: var(--fs-micro);
  max-width: 60ch;
}
.works__footer {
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
@media (max-width: 700px) {
  .works__gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--sp-5) var(--sp-3);
  }
  .works__item:first-child {
    grid-column: 1 / -1;
  }
  .works__item img {
    height: 220px;
  }
  .works__item figcaption {
    font-size: var(--fs-micro);
  }
  .works__footer {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--sp-1);
  }
}
</style>
