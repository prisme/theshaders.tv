<script setup lang="ts">
const { t, tm, rt } = useI18n();
const localePath = useLocalePath();
const paragraphs = computed(() => tm("home.manifest") as string[]);
useSeoMeta({
  title: () => `${t("about.title")} — The Shaders`,
  description: () => t("home.claim1"),
});
</script>

<template>
  <main class="page about">
    <p class="eyebrow">{{ t("about.title") }}</p>
    <h1>The Shaders</h1>
    <section class="about__manifest">
      <h2>{{ t("about.manifest") }}</h2>
      <p v-for="(p, i) in paragraphs" :key="i">{{ rt(p) }}</p>
    </section>

    <section class="about__cols">
      <div>
        <h2>{{ t("about.follow") }}</h2>
        <ul class="about__links">
          <li><a class="link-underline" target="_blank" rel="noopener" href="https://www.instagram.com/theshaders.tv/">Instagram ↗</a></li>
          <li><a class="link-underline" target="_blank" rel="noopener" href="https://facebook.com/theshaders.tv">Facebook ↗</a></li>
          <li><a class="link-underline" target="_blank" rel="noopener" href="https://twitter.com/theshaders">Twitter ↗</a></li>
          <li><a class="link-underline" target="_blank" rel="noopener" href="https://vimeo.com/theshaders">Vimeo ↗</a></li>
        </ul>
      </div>
      <div>
        <h2>{{ t("about.contact") }}</h2>
        <p><a class="link-underline" href="mailto:hello@theshaders.fr">hello@theshaders.fr</a></p>
        <p><NuxtLink class="link-underline" :to="localePath('/archive')">{{ t("about.archive") }} →</NuxtLink></p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about__manifest {
  max-width: 62ch;
}
.about__manifest p {
  color: var(--muted);
}
.about__cols {
  display: grid;
  gap: 2rem;
  grid-template-columns: 1fr;
  margin-top: 1rem;
}
@media (min-width: 700px) {
  .about__cols {
    grid-template-columns: 1fr 1fr;
  }
}
.about__links {
  list-style: none;
  padding: 0;
  margin: 0;
}
.about__links li {
  margin-bottom: 0.4em;
}
</style>
