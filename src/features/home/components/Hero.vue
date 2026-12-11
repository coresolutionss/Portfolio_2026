<script setup lang="ts">
import Banner from "../../../components/Banner.vue";
import { preloaderVisible } from "../../../composables/usePreloader";
import { t } from "../../../i18n/utils/translate";
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-copy">
          <h1 class="hero-title">Ricky <span>Gagui</span></h1>
          <div class="hero-details" v-if="!preloaderVisible">
            <Banner class="hero-banner" :copy="t('job-title')" animated />
            <p class="hero-summary">{{ t("about-intro") }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  max-height: calc(var(--lvh) * 100);
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  &-content {
    align-items: center;
    justify-content: center;
    height: 46%;

    @include mixins.landscape {
      height: 100%;

      @include mixins.mq("md") {
        padding-bottom: 30%;
      }

      @include mixins.mq("lg") {
        padding-bottom: 5%;
      }
    }

    @media (orientation: landscape) and (max-height: 480px) {
      padding-bottom: min(24vh, 96px);
    }

    &-inner {
      transform-origin: center center;
      grid-column: 1 / 13;
      gap: var(--space-xxl);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      position: relative;
      left: 50%;
      transform: translateX(-50%);

      @include mixins.landscape {
        left: 0;
        transform: translateX(0);
        grid-column: 2 / 13;
        width: fit-content;
      }
    }
  }

  &-copy {
    position: relative;
    padding-top: var(--height-header);
    text-align: center;

    @include mixins.landscape {
      padding-top: 0;
      text-align: left;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    font-size: clamp(2.25rem, 8vw, var(--font-size-title-lg));

    @include mixins.landscape {
      font-size: clamp(2.25rem, 12vh, var(--font-size-title-lg));

      span {
        display: block;
      }
    }

    @include mixins.landscape-large {
      @include mixins.mq("sm") {
        font-size: var(--font-size-title-xl);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xxl);
      }
    }
  }

  &-details {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-sm);
    width: min(42ch, calc(var(--svw) * 100 - var(--space-outer) * 2));
    padding-top: var(--space-xxs);

    @include mixins.landscape {
      position: absolute;
      top: 100%;
      left: 0;
      align-items: flex-start;
      gap: clamp(12px, 3vh, 28px);
      width: min(38vw, 460px);
    }

    @media (orientation: landscape) and (max-height: 480px) {
      width: 44vw;
    }
  }

  &-banner {
    transform: rotate(-5deg);
  }

  &-summary {
    font-size: clamp(0.875rem, 1.18vw, 1.25rem);
    line-height: 1.45;
  }
}
</style>
