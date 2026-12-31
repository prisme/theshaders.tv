<script setup lang="ts">
import archive from "~content/archive.json";
const { t, locale } = useI18n();
const localePath = useLocalePath();
const projects = archive.projects;
const totalPhotos = projects.reduce((n, p) => n + p.photos.length, 0);
const totalVideos = projects.reduce((n, p) => n + p.videos.length, 0);

useSeoMeta({
  title: () => `${t("archive.title")} — The Shaders`,
  description: () => t("archive.intro"),
});
</script>

<template>
  <main class="page archive">
    <h1>{{ t("archive.title") }}</h1>
    <p class="archive__intro">{{ t("archive.intro") }}</p>
    <p class="eyebrow archive__counts">
      {{ projects.length }} {{ t("archive.countProjects") }} · {{ totalPhotos }} {{ t("archive.countPhotos") }} · {{ totalVideos }} {{ t("archive.countVideos") }}
    </p>

    <div class="archive__grid">
      <ProjectCard v-for="(p, i) in projects" :key="p.slug" :project="p" :index="i" />
    </div>
  </main>
</template>

<style scoped>
.archive__intro {
  max-width: 46ch;
}
.archive__counts {
  margin-top: 1.5rem;
}
.archive__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2vw, 2rem);
  margin-top: clamp(2rem, 4vw, 3.5rem);
}
@media (min-width: 601px) {
  .archive__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1025px) {
  .archive__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
