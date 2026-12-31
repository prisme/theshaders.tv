<script setup lang="ts">
defineProps<{ video: { id: string; src: string; poster?: string; duration?: number }; title?: string }>();
const { t } = useI18n();
const muted = ref(true);
const started = ref(false);
</script>

<template>
  <figure class="vid">
    <video
      class="vid__el"
      controls
      playsinline
      preload="none"
      :poster="video.poster"
      :muted="muted"
      @play="started = true"
    >
      <source :src="video.src" type="video/mp4" />
    </video>
    <figcaption class="vid__cap">
      <span>{{ title }}<span v-if="video.duration"> · {{ Math.round(video.duration) }}s</span></span>
      <button class="vid__sound" type="button" :class="{ '-on': !muted }" @click="muted = !muted">
        {{ muted ? t("home.soundToggle") + " on" : t("home.soundToggle") + " off" }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.vid {
  margin: 0;
}
.vid__el {
  width: 100%;
  max-height: 80vh;
  background: #0a0a0a;
  display: block;
  margin: 0 auto;
}
.vid__cap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
  font-size: max(0.72em, 11px);
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--muted);
}
.vid__sound {
  background: none;
  border: 1px solid var(--line);
  padding: 0.5em 0.8em;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: max(0.72em, 11px);
  color: var(--fg);
}
.vid__sound.-on {
  background: #fff;
  color: #000;
}
</style>
