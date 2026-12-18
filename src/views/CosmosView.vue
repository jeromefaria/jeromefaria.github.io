<script setup lang="ts">
import { useRoute } from 'vue-router';

import CosmosVisualiser from '@/components/CosmosVisualiser.vue';
import NotFound from '@/components/NotFound.vue';
import ResponsivePicture from '@/components/ResponsivePicture.vue';
import { useChromeAutoHide } from '@/composables/useChromeAutoHide';
import { useCosmosSeed } from '@/composables/useCosmosSeed';
import { usePageHead } from '@/composables/usePageHead';
import { siteConfig } from '@/data/navigation';
import { useLocalized } from '@/i18n/localized';
import { hasCoverImage } from '@/types';
import { findRelease, releaseHead } from '@/utils/releasePermalink';
import { createReleaseSchema } from '@/utils/worksSchema';

const route = useRoute();
const { current } = useLocalized();
const seed = useCosmosSeed();
const release = findRelease('cosmos');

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
