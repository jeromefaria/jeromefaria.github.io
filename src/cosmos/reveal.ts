import type { TonesData } from './field';

export interface Heatmap {
  columns: number;
  rows: number;
  cells: Float32Array;
}

export const pieceDurationSeconds = (data: TonesData): number =>
  data.firstFrameCentreSeconds + (data.frameCount - 1) * data.hopSeconds;

export const buildHeatmap = (data: TonesData, columns: number): Heatmap => {
  const rows = data.performedToneCount;
  const { amplitudeBytes, frameCount } = data;
  const cells = new Float32Array(rows * columns);
  let peakOverall = 1;

  for (let column = 0; column < columns; column += 1) {
    const frameStart = Math.floor((column * frameCount) / columns);
    const frameEnd = Math.max(frameStart + 1, Math.floor(((column + 1) * frameCount) / columns));

    for (let row = 0; row < rows; row += 1) {
      let peak = 0;

      for (let frame = frameStart; frame < frameEnd && frame < frameCount; frame += 1) {
        const value = amplitudeBytes[frame * rows + row] ?? 0;
        if (value > peak) peak = value;
      }

      cells[row * columns + column] = peak;
      if (peak > peakOverall) peakOverall = peak;
    }
  }

  for (let index = 0; index < cells.length; index += 1) cells[index] = (cells[index] ?? 0) / peakOverall;

  return { columns, rows, cells };
};

export const playheadFraction = (data: TonesData, timeSeconds: number): number => {
  const lastFrame = data.frameCount - 1;
  const framePosition = (timeSeconds - data.firstFrameCentreSeconds) / data.hopSeconds;
  const clamped = framePosition <= 0 ? 0 : framePosition >= lastFrame ? lastFrame : framePosition;
  return clamped / lastFrame;
};

export const cellAlpha = (norm: number): number => {
  const value = 0.06 + norm * 0.55;
  return value < 0 ? 0 : value > 1 ? 1 : value;
};

export const formatClock = (seconds: number): string => {
  const whole = seconds <= 0 ? 0 : Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${rest < 10 ? '0' : ''}${rest}`;
};
