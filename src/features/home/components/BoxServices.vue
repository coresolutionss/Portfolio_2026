<script setup lang="ts">
import { computed, ref, watchEffect } from "vue";
import gsap from "gsap";
import { Vector3 } from "three";
import AppearingText from "../../../components/AppearingText.vue";
import ProjectedElement from "../../../components/ProjectedElement.vue";
import { t } from "../../../i18n/utils/translate";
import { BREAKPOINTS } from "../../../utils/sizes";

const point = new Vector3(0.75, 2.75, 6.75);
const wrapperRef = ref<HTMLDivElement | null>(null);
const timelines = ref<Record<string, { timeline: gsap.core.Timeline; delay: number }>>({});

const skills = [
  "React, Vue.js & React Native",
  "TypeScript, Node.js & NestJS",
  "Python, FastAPI & Django",
  "PostgreSQL, MongoDB & Redis",
  "AWS, Google Cloud & Docker",
  "OpenAI API & LangChain",
];

const panels = computed(() => [
  { id: "skills", title: t("services"), items: skills, delay: 0 },
  {
    id: "education",
    title: t("education"),
    items: [t("education-degree"), "Angeles University Foundation", t("education-period")],
    delay: 0.15,
  },
]);

const emit = defineEmits<{
  "timeline:created": [timeline: gsap.core.Timeline];
}>();

watchEffect((onInvalidate) => {
  if (!wrapperRef.value) return;

  const cards = Array.from(wrapperRef.value.children);
  const textAnimations = Object.values(timelines.value);
  const matchMedia = gsap.matchMedia();

  matchMedia.add(
    {
      isMobile: `(max-width: ${BREAKPOINTS.md - 1}px)`,
      isDesktop: `(min-width: ${BREAKPOINTS.md}px)`,
    },
    ({ conditions }) => {
      const timeline = gsap.timeline({ paused: true });

      if (conditions?.isDesktop) {
        timeline.fromTo(
          cards,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "none", stagger: 0.15 },
          0,
        );
      }

      for (const animation of textAnimations) {
        timeline.add(() => {
          animation.timeline.restart(true);
        }, animation.delay + 0.25);
      }

      emit("timeline:created", timeline);

      return () => {
        timeline.kill();
      };
    },
  );

  onInvalidate(() => matchMedia.revert());
});

const handleTimelineCreated = (key: string, timeline: gsap.core.Timeline, delay: number) => {
  timelines.value[key] = { timeline, delay };
};
</script>

<template>
  <ProjectedElement :point="point">
    <div ref="wrapperRef" class="box-services">
      <div v-for="panel in panels" :key="panel.id" class="box-services-panel" :class="`box-services-${panel.id}`">
        <div class="box-services-content">
          <div class="box-services-title">
            <AppearingText
              :text="panel.title"
              :steps="1"
              :duration="0.35"
              @timeline:created="(tl) => handleTimelineCreated(panel.id, tl, panel.delay)"
            />
          </div>
          <ul class="box-services-list" role="list">
            <li v-for="(item, index) in panel.items" :key="index" class="box-services-list-item">
              <AppearingText
                :text="item"
                :steps="1"
                :duration="0.35"
                @timeline:created="
                  (tl) => handleTimelineCreated(`${panel.id}-${index}`, tl, panel.delay + 0.15 + index * 0.1)
                "
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </ProjectedElement>
</template>

<style scoped lang="scss">
.box-services {
  --line-length: min(48px, calc(var(--svw) * 5));

  position: absolute;
  bottom: var(--count-height);
  width: calc(100% - var(--space-outer) * 2);
  left: var(--space-outer);
  display: grid;
  gap: var(--space-xs);

  @include mixins.landscape {
    width: 480px;
    max-width: calc(var(--svw) * 37);
    position: relative;
    left: 0;
    bottom: 0;
    padding-top: 3px;
    transform: translate(0, -50%);
  }

  @include mixins.landscape-large {
    width: 380px;
    max-width: calc(var(--svw) * 36);
  }

  &-panel {
    position: relative;

    @include mixins.landscape {
      padding-left: var(--line-length);

      &::before,
      &::after {
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
      }

      &::before {
        width: var(--line-length);
        border-top: var(--stroke-sm) solid var(--color-cyan-400);
      }

      &::after {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background-color: var(--color-cyan-400);
      }
    }
  }

  &-education {
    @include mixins.landscape {
      position: absolute;
      top: calc(100% + clamp(8px, 24vh - 74px, 106px));
      inset-inline: 0;
    }
  }

  &-content {
    border: var(--stroke-sm) solid var(--color-cyan-400);
    border-radius: var(--radius-md);
    background: linear-gradient(to bottom, var(--color-hologram-top) 0%, var(--color-hologram-bottom) 100%);
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-md);

    @include mixins.landscape {
      padding: var(--space-xs) var(--space-sm);
    }

    @include mixins.mq("md") {
      padding: var(--space-sm) var(--space-md);
    }
  }

  &-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);

    &-item {
      padding-left: 18px;
      position: relative;
      font-size: var(--font-size-md);

      @include mixins.landscape {
        font-size: var(--font-size-sm);
      }

      @include mixins.landscape-large {
        font-size: var(--font-size-lg);
      }

      &::before {
        content: "";
        position: absolute;
        left: 2px;
        top: 6px;
        width: 4px;
        height: 4px;
        background-color: var(--color-text-cyan-400);
        border-radius: 50%;
      }
    }
  }

  &-title {
    font-size: var(--font-size-title-xs);
    font-weight: 700;

    @include mixins.landscape {
      font-size: var(--font-size-title-xxs);
    }

    @include mixins.landscape-large {
      font-size: var(--font-size-title-xs);
    }
  }

  @media (orientation: landscape) and (max-height: 400px) {
    &-content {
      gap: var(--space-xs);
    }

    &-list {
      gap: var(--space-xxs);
    }

    &-list-item {
      font-size: var(--font-size-xs);
    }
  }
}
</style>
