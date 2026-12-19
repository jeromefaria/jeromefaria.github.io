<script setup lang="ts">
import { ref } from 'vue';

import { useCosmosVisualiser } from '@/composables/useCosmosVisualiser';

const props = defineProps<{
  seed?: number;
  dither?: boolean;
  maxPixelRatio?: number;
  timeSource?: () => number | null;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);

const { isSupported } = useCosmosVisualiser(canvasRef, props);

defineExpose({ isSupported });
</script>

<template>
  <div class="cosmos-visualiser">
    <canvas
      v-show="isSupported"
      ref="canvasRef"
      class="cosmos-visualiser__canvas"
      aria-hidden="true"
    />
    <slot
      v-if="!isSupported"
      name="fallback"
    />
  </div>
</template>

<style scoped lang="scss">
.cosmos-visualiser {
  width: 100%;
  height: 100%;
}

.cosmos-visualiser__canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
