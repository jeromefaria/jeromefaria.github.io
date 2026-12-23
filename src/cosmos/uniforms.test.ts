import { describe, expect, it } from 'vitest';

import rawTones from '@/data/cosmos/tones.json';

import type { RawTones } from './field';
import { frameUniforms, loadTones, seedConstants } from './field';
import {
  packFrameUniforms,
  packSeedUniforms,
  paletteStopColors,
  paletteStopPositions,
} from './uniforms';

const data = loadTones(rawTones as RawTones);
const constants = seedConstants(7, data);

describe('palette uniform arrays', () => {
  it('exposes nine stop positions from zero to one', () => {
    const positions = paletteStopPositions();
    expect(positions).toHaveLength(9);
    expect(positions[0]).toBe(0);
    expect(positions[8]).toBe(1);
  });

  it('flattens nine stop colours into twenty-seven channels', () => {
    const colors = paletteStopColors();
    expect(colors).toHaveLength(27);
    expect([colors[0], colors[1], colors[2]]).toEqual([10, 6, 48]);
  });
});

describe('packSeedUniforms', () => {
  it('lays each tone out as a four-channel texel with its static field constants', () => {
    const { toneStatic, warpBands } = packSeedUniforms(constants);
    expect(toneStatic).toHaveLength(data.toneCount * 4);
    expect(toneStatic[0]).toBeCloseTo(constants.tones[0]?.spatialFrequency ?? 0, 4);
    expect(toneStatic[1]).toBeCloseTo(constants.tones[0]?.directionCos ?? 0, 6);
    expect(toneStatic[2]).toBeCloseTo(constants.tones[0]?.directionSin ?? 0, 6);
    expect(warpBands).toHaveLength(24);
    expect(warpBands[3]).toBeCloseTo(constants.warpBands[0]?.phase ?? 0, 6);
  });
});

describe('packFrameUniforms', () => {
  it('packs per-frame strength and phase and forwards the field scale', () => {
    const frame = frameUniforms(data, constants, 1500);
    const { toneFrame, fieldSigma } = packFrameUniforms(frame);
    expect(toneFrame).toHaveLength(data.toneCount * 4);
    expect(toneFrame[0]).toBe(frame.tones[0]?.strength);
    expect(toneFrame[1]).toBe(frame.tones[0]?.phase);
    expect(fieldSigma).toBe(frame.fieldSigma);
  });
});
