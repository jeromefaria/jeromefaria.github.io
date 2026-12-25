<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import CosmosReveal from '@/components/CosmosReveal.vue';
import CosmosVisualiser from '@/components/CosmosVisualiser.vue';
import NotFound from '@/components/NotFound.vue';
import ResponsivePicture from '@/components/ResponsivePicture.vue';
import { useChromeAutoHide } from '@/composables/useChromeAutoHide';
import { useCosmosSeed } from '@/composables/useCosmosSeed';
import { useFullscreen } from '@/composables/useFullscreen';
import { usePageHead } from '@/composables/usePageHead';
import { usePlayer } from '@/composables/usePlayer';
import { getReleaseAudio } from '@/data/audio';
import { OG_CARD_DIMENSIONS, siteConfig } from '@/data/navigation';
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

const { currentTrack, currentTime, isPlaying, play, toggle, setLoop } = usePlayer();
const cosmosTracks = getReleaseAudio('cosmos');
const hasAudio = cosmosTracks.length > 0;

const isCosmosTrack = computed(() => cosmosTracks.some(track => track.key === currentTrack.value?.key));
const isCosmosPlaying = computed(() => isCosmosTrack.value && isPlaying.value);

watch(isCosmosTrack, active => setLoop(active), { immediate: true });
onBeforeUnmount(() => setLoop(false));

const fieldTime = (): number | null => (isCosmosTrack.value ? currentTime.value : null);

const releaseTitle = release?.title ?? '';
const playContext = release
  ? { album: release.title, ...(hasCoverImage(release) ? { artwork: release.coverImage } : {}) }
  : {};

const playbackLabel = computed(() =>
  (isCosmosPlaying.value ? t('player.pause') : t('player.playTitle', { title: releaseTitle })));

const startOrToggle = (): void => {
  if (isCosmosTrack.value) {
    toggle();
    return;
  }

  void play(cosmosTracks, 0, playContext);
};

const fullscreen = useFullscreen();
const fullscreenLabel = computed(() =>
  (fullscreen.isFullscreen.value ? t('cosmos.exitFullscreen') : t('cosmos.enterFullscreen')),
);

const revealed = ref(false);
const revealLabel = computed(() => (revealed.value ? t('cosmos.hideTones') : t('cosmos.revealTones')));
const toggleReveal = (): void => {
  revealed.value = !revealed.value;
};

useChromeAutoHide();

if (release) {
  const head = releaseHead(release, current.value);
  usePageHead({
    title: head.title,
    description: t('cosmos.metaDescription'),
    image: '/og-cosmos.jpg',
    imageDimensions: OG_CARD_DIMENSIONS,
    schema: createReleaseSchema(release, current.value, `${siteConfig.url}${route.path}`),
  });
}
</script>

<template>
  <NotFound v-if="!release" />
  <template v-else>
    <h1 class="visually-hidden">
      {{ releaseTitle }}
    </h1>
    <div class="cosmos">
      <CosmosVisualiser
        class="cosmos__visual"
        :seed="seed"
        :time-source="fieldTime"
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
    <CosmosReveal
      v-if="hasAudio"
      :visible="revealed"
      :time-source="fieldTime"
    />
    <button
      v-if="hasAudio"
      type="button"
      class="cosmos__playback"
      :aria-label="playbackLabel"
      @click="startOrToggle"
    >
      <svg
        class="cosmos__playback-icon"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          v-if="isCosmosPlaying"
          d="M8 5h3v14H8zM13 5h3v14h-3z"
        />
        <path
          v-else
          d="M8 5v14l11-7z"
        />
      </svg>
    </button>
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
    <button
      v-if="hasAudio"
      type="button"
      class="cosmos__reveal-toggle"
      :class="{ 'cosmos__reveal-toggle--solo': !fullscreen.isSupported.value }"
      :aria-label="revealLabel"
      :aria-pressed="revealed"
      @click="toggleReveal"
    >
      <svg
        class="cosmos__reveal-icon"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M4 7h11M4 12h16M4 17h7" />
      </svg>
    </button>
  </template>
</template>

<style scoped lang="scss">
.cosmos {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: $cosmos-void;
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
