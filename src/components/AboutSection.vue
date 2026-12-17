<script setup>
import { about, contacts } from '../content'
</script>

<template>
  <section id="sobre" class="section" aria-labelledby="about-title">
    <div class="container about">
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
      <figure class="about__portrait">
        <img
          src="/images/marcos-1000.webp"
          srcset="
            /images/marcos-600.webp   600w,
            /images/marcos-1000.webp 1000w,
            /images/marcos-1300.webp 1300w
          "
          sizes="(max-width: 700px) 180px, 240px"
          alt="Marcos Alan Lamin apontando para as luminárias de trilho em um ambiente com parede amarela."
          width="1300"
          height="1210"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}
.about__portrait {
  max-width: 240px;
}
.about__portrait img {
  width: 100%;
  height: auto;
  background: var(--bg-soft);
}
.about__copy {
  min-width: 0;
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
@media (max-width: 700px) {
  .about {
    grid-template-columns: 1fr;
    gap: var(--sp-5);
  }
  .about__portrait {
    width: 180px;
  }
}
</style>
