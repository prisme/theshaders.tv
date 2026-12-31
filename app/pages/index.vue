<script setup lang="ts">
const { t, tm, rt } = useI18n();
const isMuted = ref(true);
const isBioVisible = ref(false);
const paragraphs = computed(() => tm("home.manifest") as string[]);

useHead({
  htmlAttrs: { lang: useLocaleHead().value.htmlAttrs?.lang },
});
</script>

<template>
  <div class="shdrs">
    <video
      class="shdrs__loop"
      :class="{ '-muted': isMuted }"
      :muted="isMuted"
      autoplay
      loop
      playsinline
      preload="auto"
      poster="/images/video_poster.jpg"
    >
      <source src="https://storage.googleapis.com/shdrs/loop.mp4" type="video/mp4" />
      <source src="https://storage.googleapis.com/shdrs/loop.webm" type="video/webm" />
    </video>

    <div class="shdrs__splash" :class="{ '-muted': !isMuted || isBioVisible }">
      <div class="shdrs__logo"><ShdrsLogo /></div>
      <div class="shdrs__claim">
        <p>{{ t("home.claim1") }}</p>
        <p>{{ t("home.claim2") }}</p>
      </div>
      <div class="shdrs__social">
        <a target="_blank" rel="noopener" href="https://instagram.com/theshaders.tv">instagram</a
        ><a target="_blank" rel="noopener" href="https://facebook.com/theshaders.tv">facebook</a
        ><a target="_blank" rel="noopener" href="https://twitter.com/theshaders">twitter</a
        ><a target="_blank" rel="noopener" href="https://vimeo.com/theshaders">vimeo</a
        ><a target="_blank" rel="noopener" href="mailto:hello@theshaders.fr">say hi</a>
      </div>
    </div>

    <div class="shdrs__bio" :class="{ '-muted': !isBioVisible }">
      <div class="shdrs__bio-inner">
        <p v-for="(p, i) in paragraphs" :key="i">{{ rt(p) }}</p>
      </div>
    </div>

    <div
      class="shdrs__bio-toggle"
      :class="{ '-muted': !isBioVisible }"
      role="button"
      tabindex="0"
      @click="isBioVisible = !isBioVisible"
      @keydown.enter="isBioVisible = !isBioVisible"
    >
      {{ t("home.manifestToggle") }}
    </div>
    <div
      class="shdrs__sound-toggle"
      :class="{ '-muted': isMuted }"
      role="button"
      tabindex="0"
      @click="isMuted = !isMuted"
      @keydown.enter="isMuted = !isMuted"
    >
      {{ t("home.soundToggle") }}
    </div>
  </div>
</template>

<style scoped>
.shdrs {
  --col: min(520px, 62vh);
  position: relative;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  height: 100dvh;
  padding-bottom: max(4.75rem, 7vh);
  overflow: hidden;
  font-family: "Libre Franklin", sans-serif;
  letter-spacing: 0.13em;
  font-size: clamp(15px, 11.5px + 0.42vw, 17.5px);
  line-height: 1.7;
  text-align: center;
}
.shdrs__loop {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease-out;
  z-index: 0;
  pointer-events: none;
}
.shdrs__loop.-muted {
  opacity: 0.3;
}
.shdrs__splash {
  position: relative;
  z-index: 1;
  width: clamp(300px, 58vw, 570px);
  max-width: 100%;
  transition: opacity 1.2s ease-in;
}
.shdrs__splash.-muted {
  opacity: 0;
  pointer-events: none;
}
.shdrs__logo {
  position: relative;
  width: 100%;
  max-width: var(--col);
  margin: 0 auto;
}
.shdrs__logo svg {
  display: block;
  width: 100%;
  height: auto;
  color: #fff;
}
.shdrs__claim {
  padding: clamp(1.25rem, 2.8vw, 2.25rem) 0 clamp(1.75rem, 5vw, 3rem);
  max-width: var(--col);
  margin: 0 auto;
}
.shdrs__claim p {
  margin: 1.4em 0;
}
.shdrs__claim p:first-child {
  margin-top: 0;
}
.shdrs__claim p:last-child {
  margin-bottom: 0;
  font-size: 0.82em;
  letter-spacing: 0.16em;
}
.shdrs__social {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
.shdrs__social a {
  padding: 0.55em 0.9em;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: max(0.78em, 11px);
  text-decoration: underline;
  text-underline-position: under;
  text-underline-offset: 0.18em;
}
.shdrs__bio {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: min(520px, calc(100vw - 3rem));
  max-height: 100%;
  margin: 0 auto;
  padding: clamp(2.75rem, 7vh, 5rem) 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  font-size: 0.95em;
  line-height: 1.65;
  letter-spacing: 0.08em;
  text-align: left;
  transition: opacity 1.2s ease-in;
}
.shdrs__bio::-webkit-scrollbar {
  display: none;
}
.shdrs__bio p {
  margin: 1.2em 0;
  max-width: none;
}
.shdrs__bio-inner {
  margin: auto;
}
.shdrs__bio.-muted {
  opacity: 0;
  pointer-events: none;
  z-index: -1;
}
.shdrs__sound-toggle,
.shdrs__bio-toggle {
  position: fixed;
  bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px));
  z-index: 3;
  text-transform: uppercase;
  font-size: max(0.72em, 11px);
  padding: clamp(0.75rem, 1.4vw, 1rem);
  letter-spacing: 0.22em;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.shdrs__sound-toggle.-muted,
.shdrs__bio-toggle.-muted {
  text-decoration: line-through;
}
.shdrs__sound-toggle {
  right: calc(1.5rem + env(safe-area-inset-right, 0px));
}
.shdrs__bio-toggle {
  left: calc(1.5rem + env(safe-area-inset-left, 0px));
}
@media (max-width: 480px) {
  .shdrs__social a {
    padding: 0.5em 0.65em;
  }
}
@media (max-height: 560px) {
  .shdrs {
    font-size: 14px;
    --col: min(360px, 50vh);
    padding-bottom: max(4.75rem, 6vh);
  }
  .shdrs__claim {
    padding: 0.5rem 0 0.9rem;
    font-size: 0.95em;
    letter-spacing: 0.1em;
  }
  .shdrs__social a {
    padding: 0.3em 0.65em;
  }
}
</style>
