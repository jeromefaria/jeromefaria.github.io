<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

import CosmosVisualiser from '@/components/CosmosVisualiser.vue';
import NotFound from '@/components/NotFound.vue';
import ResponsivePicture from '@/components/ResponsivePicture.vue';
import { useChromeAutoHide } from '@/composables/useChromeAutoHide';
import { useCosmosSeed } from '@/composables/useCosmosSeed';
import { useFullscreen } from '@/composables/useFullscreen';
import { usePageHead } from '@/composables/usePageHead';
import { siteConfig } from '@/data/navigation';
import { useLocalized } from '@/i18n/localized';
import { useT } from '@/i18n/useT';
import { hasCoverImage } from '@/types';
import { findRelease, releaseHead } from '@/utils/releasePermalink';
import { createReleaseSchema } from '@/utils/worksSchema';

const route = useRoute();
const { current } = useLocalized();
const t = useT();
const seed = useCosmosSeed();
const release = findRelease('cosmos');

const cosmosRef = ref<HTMLElement | null>(null);
const fullscreen = useFullscreen(cosmosRef);
const fullscreenLabel = computed(() =>
  (fullscreen.isFullscreen.value ? t('cosmos.exitFullscreen') : t('cosmos.enterFullscreen')),
);

useChromeAutoHide();

if (release) {
  const head = releaseHead(release, current.value);
  usePageHead({
    title: head.title,
    description: head.description,
    ...(head.image ? { image: head.image } : {}),
    schema: createReleaseSchema(release, current.value, `${siteConfig.url}${route.path}`),
  });
}
</script>

<template>
  <NotFound v-if="!release" />
  <div
    v-else
    ref="cosmosRef"
    class="cosmos"
  >
    <CosmosVisualiser
      class="cosmos__visual"
      :seed="seed"
    >
      <template #fallback>
        <ResponsivePicture
          v-if="hasCoverImage(release)"
          class="cosmos__cover"
          :src="release.coverImage"
          :alt="release.title"
        />
      </template>
    </CosmosVisualiser>
    <button
      v-if="fullscreen.isSupported.value"
      type="button"
      class="cosmos__fullscreen"
      :aria-label="fullscreenLabel"
      @click="fullscreen.toggle"
    >
      <svg
        class="cosmos__fullscreen-icon"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <template v-if="fullscreen.isFullscreen.value">
          <path d="M8 4v4H4M18 8h-4V4M14 18v-4h4M4 14h4v4" />
        </template>
        <template v-else>
          <path d="M4 8V4h4M14 4h4v4M18 14v4h-4M8 18H4v-4" />
        </template>
      </svg>
    </button>
  </div>
</template>

<style scoped lang="scss">
.cosmos {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: #0a0630;
}

.cosmos__visual {
  width: 100%;
  height: 100%;
}

.cosmos__cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
