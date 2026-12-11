<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import ScrollTrigger from "gsap/ScrollTrigger";
import { previews } from "../../../content/projects/previews";
import { getFeaturedPreviews } from "../../../content/projects/previews/featured";
import { locale } from "../../../i18n/store";
import PreviewCard from "../../projects/components/PreviewCard.vue";
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";
import Button from "../../../components/Button.vue";
import { t } from "../../../i18n/utils/translate";

import type { ProjectPreview } from "../../../content/types";

const INITIAL_PROJECT_COUNT = 6;
const loadedPreviews = ref<ProjectPreview[]>([]);
const projectsGrid = ref<HTMLDivElement | null>(null);
const showAllProjects = ref(false);
const visiblePreviews = computed(() =>
  showAllProjects.value ? loadedPreviews.value : loadedPreviews.value.slice(0, INITIAL_PROJECT_COUNT),
);
const hasMoreProjects = computed(() => loadedPreviews.value.length > visiblePreviews.value.length);

const revealAllProjects = async () => {
  showAllProjects.value = true;
  await nextTick();
  ScrollTrigger.refresh();
  projectsGrid.value?.querySelectorAll<HTMLAnchorElement>("a")[INITIAL_PROJECT_COUNT]?.focus();
};

const emit = defineEmits<{
  (e: "loaded", previews: ProjectPreview[]): void;
}>();

const loadPreviews = async () => {
  const language = locale.value;
  if (!language) return;
  const func = previews[language];
  if (!func) return;
  const module = await func();
  if (locale.value !== language) return;
  loadedPreviews.value = [...getFeaturedPreviews(language), ...module.default];
  emit("loaded", loadedPreviews.value);
};

watch(locale, loadPreviews);

onMounted(loadPreviews);
</script>

<template>
  <div class="projects">
    <NotchSection class="projects-notch-start" />
    <NotchSection class="projects-notch-end" />
    <div class="grid">
      <div class="projects-title">
        <Banner class="projects-title-banner" :copy="t('selected')" size="sm" animated />
        <h2 class="projects-title-copy">{{ t("projects") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div id="projects-cards" ref="projectsGrid" class="projects-cards">
        <PreviewCard v-for="preview in visiblePreviews" :key="preview.slug" :preview="preview" />
      </div>
    </div>
    <Button
      v-if="hasMoreProjects"
      type="button"
      variant="accent"
      aria-controls="projects-cards"
      data-cursor="circle-white"
      data-sound="click"
      data-hoversound="hover"
      @click="revealAllProjects"
    >
      {{ t("all-projects") }}
    </Button>
  </div>
</template>

<style scoped lang="scss">
.projects {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  gap: var(--space-xl);
  padding-left: var(--space-outer);
  padding-right: var(--space-outer);
  background-color: var(--color-beige-400);
  min-height: calc(var(--lvh) * 100 + var(--radius-xxl));
  padding-top: 96px;
  padding-bottom: 96px;

  @include mixins.mq("md") {
    padding-top: 144px;
    padding-bottom: 144px;
    gap: var(--space-xxl);
  }

  @include mixins.mq("lg") {
    gap: var(--space-xxxl);
  }

  &-title {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }

    &-copy {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-beige-600);
      --icon-color: var(--color-beige-600);
    }
  }

  &-cards {
    max-width: 100%;
    flex: 1;
    grid-column: 1 / span 12;
    display: grid;
    gap: var(--space-lg);
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

    @include mixins.mq("md") {
      grid-column: 1 / span 12;
    }

    @include mixins.mq("lg") {
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      grid-column: 3 / span 8;
    }

    @include mixins.mq("xl") {
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    }
  }
}
</style>
