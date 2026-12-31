<script setup lang="ts">
const props = defineProps<{ photos: any[]; index: number | null; altPrefix?: string }>();
const emit = defineEmits<{ (e: "close"): void; (e: "update:index", v: number): void }>();
const { t } = useI18n();

const current = computed(() => (props.index == null ? null : props.photos[props.index]));
const closeBtn = ref<HTMLButtonElement | null>(null);

function next() {
  if (props.index == null) return;
  emit("update:index", (props.index + 1) % props.photos.length);
}
function prev() {
  if (props.index == null) return;
  emit("update:index", (props.index - 1 + props.photos.length) % props.photos.length);
}
function onKey(e: KeyboardEvent) {
  if (props.index == null) return;
  if (e.key === "Escape") emit("close");
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
}

let startX = 0;
function onPointerDown(e: PointerEvent) {
  startX = e.clientX;
}
function onPointerUp(e: PointerEvent) {
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
}

watch(
  () => props.index,
  async (v) => {
    if (typeof document === "undefined") return;
    document.documentElement.style.overflow = v == null ? "" : "hidden";
    if (v != null) await nextTick(), closeBtn.value?.focus();
  }
);

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  if (typeof document !== "undefined") document.documentElement.style.overflow = "";
});
</script>

<template>
  <div
    v-if="current"
    class="lb"
    role="dialog"
    aria-modal="true"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <div class="lb__bar">
      <span class="lb__count">{{ (index ?? 0) + 1 }} / {{ photos.length }}</span>
      <button ref="closeBtn" class="lb__btn" type="button" :aria-label="t('project.close')" @click="emit('close')">
        {{ t("project.close") }} ✕
      </button>
    </div>
    <div class="lb__stage">
      <button class="lb__nav lb__nav--prev" type="button" aria-label="previous" @click="prev">←</button>
      <figure class="lb__figure">
        <picture>
          <source type="image/avif" :srcset="current.sources.avif['1440'] || current.sources.avif['960']" />
          <source type="image/webp" :srcset="current.sources.webp['1440'] || current.sources.webp['960']" />
          <img
            :src="current.sources.jpg['1440']"
            :width="current.w"
            :height="current.h"
            :alt="`${altPrefix || ''} ${(index ?? 0) + 1}`"
          />
        </picture>
        <figcaption v-if="current.credit" class="lb__credit">{{ current.credit }}</figcaption>
      </figure>
      <button class="lb__nav lb__nav--next" type="button" aria-label="next" @click="next">→</button>
    </div>
  </div>
</template>

<style scoped>
.lb {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.96);
  display: flex;
  flex-direction: column;
  touch-action: pan-y;
}
.lb__bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: calc(0.75rem + env(safe-area-inset-top, 0px)) 1rem 0.75rem;
  font-size: max(0.72em, 11px);
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--muted);
}
.lb__btn {
  background: none;
  border: 0;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: max(0.72em, 11px);
  padding: 0.75rem;
}
.lb__stage {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0 0.5rem 1rem;
}
.lb__figure {
  margin: 0;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.lb__figure img {
  max-height: calc(100dvh - 9rem);
  width: auto;
  max-width: 100%;
  object-fit: contain;
}
.lb__credit {
  margin-top: 0.6rem;
  font-size: max(0.68em, 10px);
  color: var(--muted);
  letter-spacing: 0.16em;
}
.lb__nav {
  background: none;
  border: 0;
  font-size: 22px;
  padding: 0.5rem;
  cursor: pointer;
  color: var(--fg);
}
@media (max-width: 600px) {
  .lb__nav {
    display: none;
  }
}
</style>
