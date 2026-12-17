<script setup>
import { about, contacts } from '../content'
</script>

<template>
  <section id="sobre" class="section about-section" aria-labelledby="about-title">
    <div class="container about">
      <figure class="about__portrait">
        <picture>
          <source
            type="image/webp"
            srcset="/images/marcos-semfundo-320.webp 320w, /images/marcos-semfundo-640.webp 640w"
            sizes="(max-width: 700px) 216px, 300px"
          />
          <img
            src="/marcos/marcoslamin-semfundo.png"
            alt="Marcos Alan Lamin sorrindo e apontando para cima e para a direita."
            width="1143"
            height="1376"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </figure>
      <div class="about__copy">
        <header>
          <p class="eyebrow">{{ about.eyebrow }} a Lamin</p>
          <h2 id="about-title" class="section-head__title">{{ about.title }}</h2>
          <p class="about__role">Instalações elétricas · {{ contacts.city }}</p>
        </header>
        <div class="about__body">
          <p v-for="paragraph in about.paragraphs" :key="paragraph">{{ paragraph }}</p>
          <a href="#contato">Entre em contato <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding-bottom: 0;
}
.about {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  align-items: end;
  gap: var(--sp-8);
}
.about__portrait {
  justify-self: end;
}
.about__portrait img {
  width: auto;
  height: 360px;
}
.about__copy {
  min-width: 0;
  align-self: center;
  padding-block: var(--sp-5) var(--sp-7);
}
.about__role {
  margin-top: var(--sp-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
}
.about__body {
  margin-top: var(--sp-5);
  max-width: 42rem;
  color: var(--text-muted);
}
.about__body p + p {
  margin-top: var(--sp-4);
}
.about__body a {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-4);
  min-height: 44px;
  margin-top: var(--sp-4);
  color: var(--text);
  text-decoration: underline;
  text-underline-offset: 5px;
  font-size: var(--fs-small);
}
@media (min-width: 701px) and (max-width: 900px) {
  .about {
    grid-template-columns: 266px minmax(0, 1fr);
    gap: var(--sp-6);
  }
  .about__portrait img {
    height: 320px;
  }
}
@media (max-width: 700px) {
  .about {
    grid-template-columns: 1fr;
    gap: var(--sp-3);
  }
  .about__copy {
    grid-row: 1;
    padding-block: 0 var(--sp-3);
  }
  .about__portrait {
    justify-self: center;
  }
  .about__portrait img {
    height: 260px;
  }
}
</style>
