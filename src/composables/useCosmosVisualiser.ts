import type { Ref } from 'vue';
import { onBeforeUnmount, onMounted, ref } from 'vue';

import type { RawTones, SeedConstants, TonesData } from '@/cosmos/field';
import { DRIFT_OFFSET_SECONDS, frameUniforms, loadTones, seedConstants } from '@/cosmos/field';
import type { CosmosRenderer } from '@/cosmos/renderer';
import { createCosmosRenderer } from '@/cosmos/renderer';
import { packFrameUniforms, packSeedUniforms } from '@/cosmos/uniforms';

export interface CosmosVisualiserOptions {
  seed?: number | undefined;
  dither?: boolean | undefined;
  maxPixelRatio?: number | undefined;
  timeSource?: (() => number | null) | undefined;
}

export interface CosmosVisualiserControls {
  isSupported: Ref<boolean>;
}

let cachedTones: Promise<RawTones> | null = null;

const loadRawTones = (): Promise<RawTones> => {
  cachedTones ??= import('@/data/cosmos/tones.json').then(module => module.default as RawTones);
  return cachedTones;
};

export const useCosmosVisualiser = (
  canvasRef: Ref<HTMLCanvasElement | null>,
  options: CosmosVisualiserOptions = {},
): CosmosVisualiserControls => {
  const { seed = 0, dither = true, maxPixelRatio = 2, timeSource } = options;
  const isSupported = ref(true);

  let renderer: CosmosRenderer | null = null;
  let data: TonesData | null = null;
  let constants: SeedConstants | null = null;
  let pieceDuration = 0;
  let startTimestamp = 0;
  let frameHandle = 0;
  let motionQuery: MediaQueryList | null = null;

  const prefersReducedMotion = (): boolean => motionQuery?.matches ?? false;

  const playheadSeconds = (): number => {
    const sourced = timeSource?.() ?? null;
    if (sourced !== null) return sourced;
    const elapsed = (performance.now() - startTimestamp) / 1000;
    return elapsed % pieceDuration;
  };

  const resizeToDisplay = (canvas: HTMLCanvasElement): void => {
    const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  };

  const drawFrame = (): void => {
    const canvas = canvasRef.value;
    if (!renderer || !canvas || !data || !constants) return;
    resizeToDisplay(canvas);
    const driftTime = DRIFT_OFFSET_SECONDS + playheadSeconds();
    renderer.renderFrame(packFrameUniforms(frameUniforms(data, constants, driftTime)), canvas.width, canvas.height, dither);
  };

  const loop = (): void => {
    drawFrame();
    frameHandle = requestAnimationFrame(loop);
  };

  const pause = (): void => {
    if (frameHandle) cancelAnimationFrame(frameHandle);
    frameHandle = 0;
  };

  const resume = (): void => {
    if (!renderer || frameHandle || prefersReducedMotion()) return;
    loop();
  };

  const handleVisibility = (): void => {
    if (document.visibilityState === 'hidden') pause();
    else resume();
  };

  const handleMotionPreference = (): void => {
    if (!prefersReducedMotion()) {
      resume();
      return;
    }

    pause();
    drawFrame();
  };

  const handleResize = (): void => {
    if (!frameHandle) drawFrame();
  };

  const start = async (): Promise<void> => {
    const canvas = canvasRef.value;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      isSupported.value = false;
      return;
    }
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    data = loadTones(await loadRawTones());
    constants = seedConstants(seed, data);
    pieceDuration = data.firstFrameCentreSeconds + (data.frameCount - 1) * data.hopSeconds;
    renderer = createCosmosRenderer(gl);
    renderer.uploadSeed(packSeedUniforms(constants));
    startTimestamp = performance.now();
    if (prefersReducedMotion()) drawFrame();
    else loop();
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionPreference);
  };

  const stop = (): void => {
    pause();
    document.removeEventListener('visibilitychange', handleVisibility);
    window.removeEventListener('resize', handleResize);
    motionQuery?.removeEventListener('change', handleMotionPreference);
    motionQuery = null;
    renderer?.dispose();
    renderer = null;
  };

  onMounted(start);
  onBeforeUnmount(stop);

  return { isSupported };
};
