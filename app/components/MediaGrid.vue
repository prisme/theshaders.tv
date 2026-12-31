<script setup lang="ts">
defineProps<{ photos: any[]; altPrefix?: string }>();
const emit = defineEmits<{ (e: "open", index: number): void }>();
</script>

<template>
  <ul class="grid">
    <li v-for="(ph, i) in photos" :key="ph.id" class="grid__item">
      <button class="grid__btn" type="button" :aria-label="`${altPrefix || ''} ${i + 1}`" @click="emit('open', i)">
        <picture>
          <source type="image/avif" :srcset="srcset(ph.sources.avif)" sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          <source type="image/webp" :srcset="srcset(ph.sources.webp)" sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          <img
            :src="ph.sources.jpg['1440']"
            :width="ph.w"
            :height="ph.h"
            :alt="`${altPrefix || ''} ${i + 1}`"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </button>
    </li>
  </ul>
</template>

<style scoped>
.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(0.5rem, 1.2vw, 1rem);
}
@media (min-width: 601px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1025px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.grid__btn {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: #0a0a0a;
  cursor: zoom-in;
  overflow: hidden;
}
.grid__btn img {
  width: 100%;
  height: auto;
  display: block;
}
.grid__btn:hover img {
  opacity: 0.88;
}
</style>
