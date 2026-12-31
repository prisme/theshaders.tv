<script setup lang="ts">
import archive from "~content/archive.json";

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const projects = archive.projects as any[];

const idx = computed(() => projects.findIndex((p) => p.slug === String(route.params.slug)));
if (idx.value < 0) {
  throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
}
const project = computed(() => projects[idx.value]);
const prev = computed(() => projects[(idx.value - 1 + projects.length) % projects.length]);
const next = computed(() => projects[(idx.value + 1) % projects.length]);

const kinds = computed(() => (locField(project.value.kinds, locale.value) as any) as string[]);
const summary = computed(() => locField(project.value.summary, locale.value));
const body = computed(() => locField(project.value.body, locale.value));
const credits = computed(() => ((project.value.credits || []) as { role: any; name: string }[]).filter((c) => c.name));

const lightbox = ref<number | null>(null);

const coverHref = computed(() => {
  const p = project.value;
  const c = p.photos.find((x: any) => x.id === p.cover) || p.photos[0];
  return c ? c.sources.jpg["1440"] : "/images/fb_img.jpg";
});

useSeoMeta({
  title: () => `${project.value.title} — The Shaders`,
  description: () => summary.value,
  ogTitle: () => `${project.value.title} — The Shaders (${project.value.years})`,
  ogDescription: () => summary.value,
  ogImage: () => `https://www.theshaders.fr${coverHref.value}`,
});
</script>

<template>
  <main class="page project">
    <NuxtLink class="eyebrow link-underline" :to="localePath('/archive')">← {{ t("project.back") }}</NuxtLink>

    <header class="project__head">
      <p class="eyebrow">{{ (kinds || []).join(" · ") }} — {{ project.years }}</p>
      <h1>{{ project.title }}</h1>
      <p v-if="project.venue || project.city" class="meta">
        {{ [project.venue, project.city].filter(Boolean).join(" — ") }}
      </p>
      <p class="project__summary">{{ summary }}</p>
      <p v-if="body" class="project__body">{{ body }}</p>

      <dl v-if="credits.length" class="project__credits">
        <div v-for="(c, i) in credits" :key="i" class="project__credit">
          <dt>{{ locField(c.role, locale) }}</dt>
          <dd>{{ c.name || "—" }}</dd>
        </div>
      </dl>
      <ul v-if="(project.links || []).length" class="project__links">
        <li v-for="(l, i) in project.links" :key="i">
          <a class="link-underline" :href="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
        </li>
      </ul>
    </header>

    <section v-if="project.videos.length" class="project__section">
      <h2>{{ t("project.videos") }} · {{ project.videos.length }}</h2>
      <div class="project__videos">
        <VideoBlock v-for="v in project.videos" :key="v.id" :video="v" :title="project.title" />
      </div>
    </section>

    <section class="project__section">
      <h2>{{ t("project.photos") }} · {{ project.photos.length }}</h2>
      <MediaGrid :photos="project.photos" :alt-prefix="`${project.title} — ${project.years}`" @open="(i) => (lightbox = i)" />
    </section>

    <nav class="project__pager" aria-label="Projects">
      <NuxtLink class="link-underline" :to="localePath(`/archive/${prev.slug}`)">← {{ prev.title }}</NuxtLink>
      <NuxtLink class="link-underline" :to="localePath(`/archive/${next.slug}`)">{{ next.title }} →</NuxtLink>
    </nav>

    <Lightbox
      :photos="project.photos"
      :index="lightbox"
      :alt-prefix="`${project.title} — ${project.years}`"
      @close="lightbox = null"
      @update:index="(i) => (lightbox = i)"
    />
  </main>
</template>

<style scoped>
.project__head {
  margin: 2rem 0 0;
  max-width: 70ch;
}
.project__summary {
  font-size: 1.05em;
  margin-top: 1.5rem;
}
.project__body {
  color: var(--muted);
  margin-top: 1rem;
}
.project__credits {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  margin: 1.75rem 0 0;
  font-size: 0.85em;
}
.project__credit {
  display: flex;
  gap: 0.5rem;
}
.project__credit dt {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: max(0.72em, 11px);
  color: var(--muted);
}
.project__credit dd {
  margin: 0;
}
.project__links {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
  font-size: 0.9em;
}
.project__section {
  margin-top: 1rem;
}
.project__videos {
  display: grid;
  gap: 1.5rem;
}
.project__pager {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 4rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  font-size: 0.9em;
}
.project__pager a {
  text-decoration: none;
}
</style>
