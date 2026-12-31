<script setup lang="ts">
const props = defineProps<{ project: any; index?: number }>();
const { locale, t } = useI18n();
const localePath = useLocalePath();

const cover = computed(() => {
  const p = props.project;
  return p.photos.find((x: any) => x.id === p.cover) || p.photos[0];
});
const yearLabel = computed(() => props.project.years);
const kinds = computed(() => (locField(props.project.kinds, locale.value) as unknown as string[]) || []);
</script>

<template>
  <article class="card">
    <NuxtLink class="card__link" :to="localePath(`/archive/${project.slug}`)">
      <div class="card__media">
        <picture v-if="cover">
          <source type="image/avif" :srcset="srcset(cover.sources.avif)" sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          <source type="image/webp" :srcset="srcset(cover.sources.webp)" sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          <img
            :src="cover.sources.jpg['1440']"
            :width="cover.w"
            :height="cover.h"
            :alt="`${project.title} — ${project.years}`"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div class="card__body">
        <span class="card__year">{{ yearLabel }}</span>
        <h2 class="card__title">{{ project.title }}</h2>
        <span class="card__kinds">{{ (kinds || []).join(" · ") }}</span>
      </div>
    </NuxtLink>
  </article>
</template>

<style scoped>
.card {
  position: relative;
}
.card__link {
  display: block;
  text-decoration: none;
  color: inherit;
}
.card__media {
  overflow: hidden;
  background: #0a0a0a;
}
.card__media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.card__link:hover .card__media img,
.card__link:focus-visible .card__media img {
  transform: scale(1.03);
}
.card__body {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1rem;
  align-items: baseline;
  padding-top: 0.9rem;
}
.card__year {
  grid-row: span 2;
  color: var(--muted);
  font-size: max(0.72em, 11px);
  letter-spacing: 0.22em;
}
.card__title {
  font-size: 1.05em;
  font-weight: 400;
  letter-spacing: 0.1em;
  margin: 0;
}
.card__kinds {
  color: var(--muted);
  font-size: 0.78em;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-top: 0.25em;
}
@media (prefers-reduced-motion: reduce) {
  .card__media img {
    transition: none;
  }
  .card__link:hover .card__media img {
    transform: none;
  }
}
</style>
