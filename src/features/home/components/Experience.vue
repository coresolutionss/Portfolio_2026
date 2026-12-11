<script setup lang="ts">
import { computed } from "vue";
import NotchSection from "../../../components/NotchSection.vue";
import { experience } from "../../../content/experience";
import { LOCALE_DEFAULT, LOCALES } from "../../../i18n/constants";
import { locale } from "../../../i18n/store";
import { t } from "../../../i18n/utils/translate";

const language = computed(() => (locale.value === "de" ? "de" : LOCALE_DEFAULT));
const dateFormat = computed(
  () => new Intl.DateTimeFormat(LOCALES[language.value].iso, { month: "short", year: "numeric", timeZone: "UTC" }),
);
const formatMonth = (month: string) => dateFormat.value.format(new Date(`${month}-01T00:00:00Z`));
</script>

<template>
  <section class="experience" aria-labelledby="experience-title">
    <NotchSection class="experience-notch" aria-hidden="true" />
    <div class="grid">
      <div class="experience-content">
        <h2 id="experience-title" class="experience-title">{{ t("experience") }}</h2>
        <ol class="experience-timeline" role="list">
          <li v-for="job in experience" :key="job.company" class="experience-entry">
            <p class="experience-dates">
              <time :datetime="job.start">{{ formatMonth(job.start) }}</time>
              <span> – </span>
              <time :datetime="job.end">{{ formatMonth(job.end) }}</time>
            </p>
            <h3 class="experience-company">{{ job.company }}</h3>
            <p class="experience-role">{{ job[language].role }}</p>
            <ul class="experience-highlights">
              <li v-for="highlight in job[language].highlights" :key="highlight">{{ highlight }}</li>
            </ul>
            <p class="experience-technologies">{{ job.technologies.join(" · ") }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.experience {
  position: relative;
  width: 100%;
  padding: clamp(72px, 9vw, 132px) var(--space-outer);
  background: var(--color-beige-600);

  &-notch {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-100%);
    --icon-color: var(--color-beige-600);
    pointer-events: none;
  }

  &-content {
    grid-column: 1 / -1;

    @include mixins.mq("lg") {
      grid-column: 3 / span 8;
    }
  }

  &-title {
    margin-bottom: var(--space-xl);
    font-size: clamp(2rem, 5vw, var(--font-size-title-lg));
    font-weight: 900;
    line-height: var(--line-height-title);
  }

  &-timeline {
    display: grid;
    gap: var(--space-xl);
    border-inline-start: var(--stroke-md) solid var(--color-beige-700);
    margin-inline-start: var(--space-xxs);
    padding-inline-start: var(--space-lg);
  }

  &-entry {
    position: relative;

    &::before {
      content: "";
      position: absolute;
      top: 0.4em;
      inset-inline-start: calc(-1 * var(--space-lg) - 5px);
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-dark-blue-600);
    }
  }

  &-dates,
  &-technologies {
    color: var(--color-text-300);
    font-size: var(--font-size-sm);
  }

  &-company {
    margin-top: var(--space-xxs);
    font-size: var(--font-size-title-sm);
    font-weight: 900;
  }

  &-role {
    font-size: var(--font-size-lg);
    font-weight: 700;
  }

  &-highlights {
    display: grid;
    gap: var(--space-xxs);
    margin-block: var(--space-sm);
    padding-inline-start: var(--space-md);
    list-style: disc;
    line-height: 1.45;
  }

  &-technologies {
    font-weight: 700;
  }
}
</style>
