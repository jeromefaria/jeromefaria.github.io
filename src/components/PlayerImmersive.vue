<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import CosmosVisualiser from '@/components/CosmosVisualiser.vue';
import IconClose from '@/components/IconClose.vue';
import PlayerArtwork from '@/components/PlayerArtwork.vue';
import PlayerSeek from '@/components/PlayerSeek.vue';
import TransportControls from '@/components/TransportControls.vue';
import { useCosmosSeed } from '@/composables/useCosmosSeed';
import { IDLE_REVEAL_DELAY_MS, useIdleReveal } from '@/composables/useIdleReveal';
import { usePlayer } from '@/composables/usePlayer';
import { DRIFT_OFFSET_SECONDS } from '@/cosmos/field';
import { getReleaseAudio } from '@/data/audio';
import { useT } from '@/i18n/useT';

const COSMOS_RELEASE_ID = 'cosmos';

const emit = defineEmits<{ exit: [] }>();

const t = useT();
const { currentTrack, currentTime } = usePlayer();
const seed = useCosmosSeed();

const isCosmosBackdrop = computed(() =>
  getReleaseAudio(COSMOS_RELEASE_ID).some(track => track.key === currentTrack.value?.key));

const { isIdle } = useIdleReveal(IDLE_REVEAL_DELAY_MS, isCosmosBackdrop);

// eslint-disable-next-line local/no-comments -- irreducible dual-timeline gotcha
// The audio plays the mastered timeline (currentTime); the field's drift clock leads it by DRIFT_OFFSET_SECONDS (field.ts §6), so advance the clock to keep the field on the music.
const fieldTime = (): number => currentTime.value + DRIFT_OFFSET_SECONDS;

const closeButton = ref<HTMLElement>();

onMounted(() => closeButton.value?.focus());
</script>

<template>
  <div
    class="player-screen__immersive"
    :class="{
      'player-screen__immersive--field': isCosmosBackdrop,
      'player-screen__immersive--field-idle': isCosmosBackdrop && isIdle,
    }"
    @click="emit('exit')"
    @touchstart.stop
    @touchend.stop
  >
    <CosmosVisualiser
      v-if="isCosmosBackdrop"
      class="player-screen__immersive-visualiser"
      :seed="seed"
      :time-source="fieldTime"
      aria-hidden="true"
    />

    <div class="player-screen__immersive-art">
      <PlayerArtwork />
    </div>

    <div
      class="player-screen__immersive-bar"
      @click.stop
    >
      <TransportControls />

      <PlayerSeek :label="t('player.seekGeneric')" />
    </div>

    <button
      ref="closeButton"
      type="button"
      class="player-screen__immersive-close"
      :aria-label="t('player.exitArtwork')"
      @click.stop="emit('exit')"
    >
      <IconClose />
    </button>
  </div>
</template>
