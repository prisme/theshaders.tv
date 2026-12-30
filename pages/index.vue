<template>
  <div class="shdrs">
    <video class="shdrs__loop" :class="{ '-muted': isMuted }" :muted="isMuted" autoplay loop playsinline preload="auto" poster="images/video_poster.jpg">
      <source src="https://storage.googleapis.com/shdrs/loop.mp4" type="video/mp4" />
      <source src="https://storage.googleapis.com/shdrs/loop.webm" type="video/webm" />
    </video>
    <div class="shdrs__splash" :class="{ '-muted': !isMuted || isBioVisible }">
      <div class="shdrs__logo"><Logo /></div>
      <div class="shdrs__claim">
        <p>The Shaders is an Artists &amp; Technologists creative group based in Paris, founded in 2004.</p>
        <p>Immersive Music Visualization, Live Visual Performance, Digital Art</p>
      </div>
      <div class="shdrs__social">
        <a class="shdrs__ig" target="_blank" href="//instagram.com/theshaders.tv">instagram</a><a class="shdrs__fb" target="_blank" href="//facebook.com/theshaders.tv">facebook</a
        ><a class="shdrs__tw" target="_blank" href="//twitter.com/theshaders">twitter</a><a class="shdrs__vm" target="_blank" href="//vimeo.com/theshaders">vimeo</a
        ><a class="shdrs__mailto" target="_blank" href="mailto:hello@theshaders.fr">say hi</a>
      </div>
    </div>
    <div class="shdrs__bio" :class="{ '-muted': !isBioVisible }">
      <div class="shdrs__bio-inner">
        <p>Since 2004, The Shaders have been pushing the boundaries of common perception of Time and Space, immersing audiences in video &amp; lighting scenographic installations</p>
        <p>
          The Paris based collective is all about creativity and tech flavoured experimentations. Bolstered by an extensive VJ experience, The Shaders have developed a unique aesthetics to create the
          abstract works of art that have become their trademark.
        </p>
        <p>
          The collective excels at conceiving tailored-made, live in situ performances, which reveal a transmedial synaesthetic visual language. Thus placing the audience at the heart of their
          performance, The Shaders create a phenomenological experience, epitomising the collective and societal dimension of the festive party spirit that inspires their creations.
        </p>
        <p>The Shaders’ ephemeral and singular approach literally embody the uniqueness of the on-going celebration and the resulting sense of communion.</p>
      </div>
    </div>

    <div class="shdrs__bio-toggle" :class="{ '-muted': !isBioVisible }" @click="isBioVisible = !isBioVisible">manifest</div>
    <div class="shdrs__sound-toggle" :class="{ '-muted': isMuted }" @click="isMuted = !isMuted">experience</div>
  </div>
</template>

<script>
import Logo from "~/static/images/logo.svg";
export default {
  components: {
    Logo,
  },
  data() {
    return {
      isMuted: true,
      isBioVisible: false,
    };
  },
};
</script>

<style lang="scss">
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

  &__loop {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
    transition: opacity 0.3s ease-out;
    z-index: 0;
    pointer-events: none;
    &.-muted {
      opacity: 0.3;
    }
  }
  &__splash {
    position: relative;
    z-index: 1;
    width: clamp(300px, 58vw, 570px);
    max-width: 100%;
    transition: opacity 1.2s ease-in;
    &.-muted {
      opacity: 0;
      pointer-events: none;
    }
  }
  &__logo {
    position: relative;
    width: 100%;
    max-width: var(--col);
    margin: 0 auto;
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
    path {
      fill: #fff;
    }
  }
  &__claim {
    padding: clamp(1.25rem, 2.8vw, 2.25rem) 0 clamp(1.75rem, 5vw, 3rem);
    max-width: var(--col);
    margin: 0 auto;

    p {
      margin: 1.4em 0;
      &:first-child {
        margin-top: 0;
      }
      &:last-child {
        margin-bottom: 0;
        font-size: 0.82em;
        letter-spacing: 0.16em;
      }
    }
  }
  &__social {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    a {
      padding: 0.55em 0.9em;
      color: white;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      font-size: max(0.78em, 11px);
      text-decoration: underline;
      text-underline-position: under;
      text-underline-offset: 0.18em;
    }
  }
  &__bio {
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
    &::-webkit-scrollbar {
      display: none;
    }
    font-size: 0.95em;
    line-height: 1.65;
    letter-spacing: 0.08em;
    text-align: left;
    p {
      margin: 1.2em 0;
    }
    &-inner {
      margin: auto;
    }
    transition: opacity 1.2s ease-in;
    &.-muted {
      opacity: 0;
      pointer-events: none;
      z-index: -1;
    }
  }
  &__sound-toggle,
  &__bio-toggle {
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
    &.-muted {
      text-decoration: line-through;
    }
  }
  &__sound-toggle {
    right: calc(1.5rem + env(safe-area-inset-right, 0px));
  }
  &__bio-toggle {
    left: calc(1.5rem + env(safe-area-inset-left, 0px));
  }

  @media (max-width: 480px) {
    &__social a {
      padding: 0.5em 0.65em;
    }
  }
  @media (max-height: 560px) {
    font-size: 14px;
    --col: min(360px, 50vh);
    padding-bottom: max(4.75rem, 6vh);
    &__claim {
      padding: 0.5rem 0 0.9rem;
      font-size: 0.95em;
      letter-spacing: 0.1em;
    }
    &__social a {
      padding: 0.3em 0.65em;
    }
  }
}
</style>
