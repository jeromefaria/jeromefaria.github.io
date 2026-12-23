import type { Ref } from 'vue';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { TonesData } from '@/cosmos/field';
import type { Heatmap } from '@/cosmos/reveal';
import { buildHeatmap, cellAlpha, pieceDurationSeconds, playheadFraction } from '@/cosmos/reveal';
import { loadCosmosTones } from '@/cosmos/tonesSource';

export interface CosmosRevealOptions {
  visible: () => boolean;
  timeSource: () => number | null;
  columns?: number | undefined;
  maxPixelRatio?: number | undefined;
}

export interface CosmosRevealControls {
  durationSeconds: Ref<number>;
  positionSeconds: Ref<number>;
}

const CURSOR_HALF_WIDTH = 9;

export const useCosmosReveal = (
  canvasRef: Ref<HTMLCanvasElement | null>,
  options: CosmosRevealOptions,
): CosmosRevealControls => {
  const { visible, timeSource, columns = 256, maxPixelRatio = 2 } = options;
  const durationSeconds = ref(0);
  const positionSeconds = ref(0);

  let data: TonesData | null = null;
  let heatmap: Heatmap | null = null;
  let frameHandle = 0;
  let motionQuery: MediaQueryList | null = null;

  const prefersReducedMotion = (): boolean => motionQuery?.matches ?? false;

  const drawCursor = (context: CanvasRenderingContext2D, fraction: number, width: number, height: number): void => {
    const cursorX = fraction * width;
    const glow = context.createLinearGradient(cursorX - CURSOR_HALF_WIDTH, 0, cursorX + CURSOR_HALF_WIDTH, 0);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0)');
    glow.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = glow;
    context.fillRect(cursorX - CURSOR_HALF_WIDTH, 0, CURSOR_HALF_WIDTH * 2, height);
    context.fillStyle = 'rgba(255, 255, 255, 0.92)';
    context.fillRect(cursorX - 1, 0, 2, height);
  };

  const draw = (): void => {
    const canvas = canvasRef.value;
    if (!canvas || !heatmap) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    context.clearRect(0, 0, width, height);
    const { columns: columnCount, rows, cells } = heatmap;
    const columnWidth = width / columnCount;
    const rowHeight = height / rows;

    for (let row = 0; row < rows; row += 1) {
      const top = (rows - 1 - row) * rowHeight;

      for (let column = 0; column < columnCount; column += 1) {
        const norm = cells[row * columnCount + column] ?? 0;
        if (norm <= 0.02) continue;
        context.fillStyle = `rgba(255, 255, 255, ${cellAlpha(norm).toFixed(3)})`;
        context.fillRect(column * columnWidth, top, columnWidth + 0.6, Math.max(1, rowHeight - 0.5));
      }
    }

    const sourced = timeSource();
    const whole = sourced === null ? 0 : Math.floor(sourced);
    if (positionSeconds.value !== whole) positionSeconds.value = whole;

    if (sourced === null || !data) return;
    drawCursor(context, playheadFraction(data, sourced), width, height);
  };

  const pause = (): void => {
    if (frameHandle) cancelAnimationFrame(frameHandle);
    frameHandle = 0;
  };

  const loop = (): void => {
    draw();
    frameHandle = requestAnimationFrame(loop);
  };

  const refresh = (): void => {
    pause();
    if (!heatmap || !visible()) return;
    if (prefersReducedMotion() || document.visibilityState === 'hidden') {
      draw();
      return;
    }

    loop();
  };

  const handleResize = (): void => {
    if (!frameHandle) draw();
  };

  const start = async (): Promise<void> => {
    data = await loadCosmosTones();
    heatmap = buildHeatmap(data, columns);
    durationSeconds.value = pieceDurationSeconds(data);
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('resize', handleResize);
    refresh();
  };

  const stop = (): void => {
    pause();
    motionQuery?.removeEventListener('change', refresh);
    motionQuery = null;
    document.removeEventListener('visibilitychange', refresh);
    window.removeEventListener('resize', handleResize);
  };

  watch(visible, refresh);

  onMounted(start);
  onBeforeUnmount(stop);

  return { durationSeconds, positionSeconds };
};
