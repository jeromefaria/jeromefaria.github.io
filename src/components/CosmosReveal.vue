<script setup lang="ts">
import { computed, ref } from 'vue';

import { useCosmosReveal } from '@/composables/useCosmosReveal';
import { formatClock } from '@/cosmos/reveal';

const props = defineProps<{
  visible: boolean;
  timeSource: () => number | null;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);

const { durationSeconds, positionSeconds } = useCosmosReveal(canvasRef, {
  visible: () => props.visible,
  timeSource: props.timeSource,
});

const positionLabel = computed(() => formatClock(positionSeconds.value));
const durationLabel = computed(() => formatClock(durationSeconds.value));
</script>

<template>
  <div
    class="cosmos__reveal"
    :class="{ 'cosmos__reveal--on': visible }"
    :aria-hidden="!visible"
  >
    <canvas
      ref="canvasRef"
      class="cosmos__reveal-canvas"
      aria-hidden="true"
    />
    <div class="cosmos__reveal-scale">
      <span>{{ positionLabel }}</span>
      <span>{{ durationLabel }}</span>
    </div>
  </div>
</template>
