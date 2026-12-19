import { describe, expect, it } from 'vitest';

import type { TonesData } from './field';
import { buildHeatmap, cellAlpha, formatClock, pieceDurationSeconds, playheadFraction } from './reveal';

const makeData = (overrides: Partial<TonesData> = {}): TonesData => ({
  amplitudeBytes: new Uint8Array([10, 0, 50, 0, 100, 80]),
  frameCount: 3,
  performedToneCount: 2,
  amplitudeScale: 100,
  firstFrameCentreSeconds: 2,
  hopSeconds: 0.5,
  tones: [
    { frequency: 144, driftHz: 0 },
    { frequency: 288, driftHz: 0 },
  ],
  toneCount: 2,
  ...overrides,
});

describe('pieceDurationSeconds', () => {
  it('spans the first frame centre plus the remaining hops', () => {
    expect(pieceDurationSeconds(makeData())).toBe(3);
  });
});

describe('buildHeatmap', () => {
  it('max-pools each column and normalises to the overall peak', () => {
    const heatmap = buildHeatmap(makeData(), 3);

    expect(heatmap.rows).toBe(2);
    expect(heatmap.columns).toBe(3);
    expect(heatmap.cells[0 * 3 + 0]).toBeCloseTo(0.1, 5);
    expect(heatmap.cells[0 * 3 + 2]).toBeCloseTo(1, 5);
    expect(heatmap.cells[1 * 3 + 2]).toBeCloseTo(0.8, 5);
    expect(heatmap.cells[1 * 3 + 0]).toBe(0);
  });

  it('widens a bucket to at least one frame when columns exceed frames', () => {
    const heatmap = buildHeatmap(makeData(), 6);

    expect(heatmap.cells.length).toBe(2 * 6);
    expect(Math.max(...heatmap.cells)).toBeCloseTo(1, 5);
  });

  it('keeps all cells at zero for a silent set', () => {
    const silent = makeData({ amplitudeBytes: new Uint8Array([0, 0, 0, 0, 0, 0]) });
    const heatmap = buildHeatmap(silent, 3);

    expect(Math.max(...heatmap.cells)).toBe(0);
  });
});

describe('playheadFraction', () => {
  it('clamps to the start before the first frame', () => {
    expect(playheadFraction(makeData(), 0)).toBe(0);
  });

  it('clamps to the end past the last frame', () => {
    expect(playheadFraction(makeData(), 999)).toBe(1);
  });

  it('maps an interior time to a fraction along the set', () => {
    expect(playheadFraction(makeData(), 2.5)).toBeCloseTo(0.5, 5);
  });
});

describe('cellAlpha', () => {
  it('floors a silent cell at the base alpha', () => {
    expect(cellAlpha(0)).toBeCloseTo(0.06, 5);
  });

  it('caps a loud cell at full opacity', () => {
    expect(cellAlpha(5)).toBe(1);
  });

  it('scales linearly between the floor and the cap', () => {
    expect(cellAlpha(0.4)).toBeCloseTo(0.28, 5);
  });
});

describe('formatClock', () => {
  it('pads seconds under ten', () => {
    expect(formatClock(65)).toBe('1:05');
  });

  it('renders a round minute', () => {
    expect(formatClock(1845)).toBe('30:45');
  });

  it('floors a negative time to zero', () => {
    expect(formatClock(-5)).toBe('0:00');
  });
});
