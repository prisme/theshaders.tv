<script setup lang="ts">
const { t, locale, locales } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
</script>

<template>
  <nav class="nav" aria-label="Main">
    <NuxtLink class="nav__link" :to="localePath('/archive')">{{ t("nav.archive") }}</NuxtLink>
    <NuxtLink class="nav__link" :to="localePath('/about')">{{ t("nav.about") }}</NuxtLink>
    <span class="nav__langs" aria-label="Language">
      <template v-for="l in locales" :key="l.code">
        <NuxtLink
          v-if="l.code !== locale"
          class="nav__link nav__link--lang"
          :to="switchLocalePath(l.code)"
          :hreflang="l.code"
        >
          {{ l.name }}
        </NuxtLink>
        <span v-else class="nav__current" aria-current="true">{{ l.name }}</span>
      </template>
    </span>
    <a
      class="nav__link"
      href="https://www.instagram.com/theshaders.tv/"
      target="_blank"
      rel="noopener"
      >{{ t("nav.instagram") }} ↗</a
    >
  </nav>
</template>

<style scoped>
.nav {
  position: fixed;
  top: calc(1.1rem + env(safe-area-inset-top, 0px));
  right: calc(1.25rem + env(safe-area-inset-right, 0px));
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: baseline;
  gap: 0.25rem 1.15rem;
  font-size: max(0.72em, 11px);
  text-transform: uppercase;
  letter-spacing: 0.2em;
  line-height: 1;
}
.nav a {
  text-decoration: none;
  color: var(--fg);
  padding: 0.55em 0.1em;
}
.nav a:hover {
  text-decoration: underline;
  text-underline-offset: 0.3em;
}
.nav__current {
  color: var(--muted);
  padding: 0.55em 0.1em;
}
.nav__langs {
  display: inline-flex;
  gap: 0.5rem;
}
.nav__link--lang {
  color: var(--muted) !important;
}
</style>
