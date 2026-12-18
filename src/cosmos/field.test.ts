import { describe, expect, it } from 'vitest';

import rawTones from '@/data/cosmos/tones.json';

import type { RawTones } from './field';
import {
  ACTIVE_THRESHOLD,
  amplitudeAt,
  frameUniforms,
  hashToUnitInterval,
  loadTones,
  paletteColor,
  seedConstants,
} from './field';

const toBase64 = (bytes: number[]): string => Buffer.from(bytes).toString('base64');

const syntheticTones: RawTones = {
  amp_u8_b64: toBase64([10, 0, 50, 80]),
  frames: 2,
  tones: [100, 200],
  ampScale: 100,
  firstFrameCentreSeconds: 2,
  hopSeconds: 0.5,
  devHz: [5, 0],
};

describe('hashToUnitInterval', () => {
  it('is deterministic and bounded to [0, 1)', () => {
    for (const seed of [0, 1, 77, 104729]) {
      const value = hashToUnitInterval(seed);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
      expect(hashToUnitInterval(seed)).toBe(value);
    }
  });

  it('decorrelates adjacent seeds', () => {
    expect(hashToUnitInterval(1)).not.toBe(hashToUnitInterval(2));
  });
});

describe('paletteColor', () => {
  it('returns the first stop at the low end and clamps below zero', () => {
    expect(paletteColor(0)).toEqual([10, 6, 48]);
    expect(paletteColor(-0.5)).toEqual([10, 6, 48]);
  });

  it('returns the last stop at the high end and clamps above one', () => {
    expect(paletteColor(1)).toEqual([246, 205, 255]);
    expect(paletteColor(1.5)).toEqual([246, 205, 255]);
  });

  it('lands on an interior stop exactly', () => {
    expect(paletteColor(0.3)).toEqual([5, 13, 132]);
  });

  it('eases monotonically between stops', () => {
    const [red] = paletteColor(0.08);
    expect(red).toBeGreaterThan(10);
    expect(red).toBeLessThan(38);
  });
});

describe('loadTones', () => {
  it('decodes the amplitude bytes and appends the four bed tones', () => {
    const data = loadTones(syntheticTones);
    expect(data.amplitudeBytes).toEqual(new Uint8Array([10, 0, 50, 80]));
    expect(data.performedToneCount).toBe(2);
    expect(data.toneCount).toBe(6);
    expect(data.tones.map(tone => tone.frequency)).toEqual([100, 200, 192, 256, 280, 288]);
    expect(data.tones.map(tone => tone.driftHz)).toEqual([5, 0, 0, 0, 0, 0]);
  });

  it('defaults missing drift values to zero', () => {
    const data = loadTones({ ...syntheticTones, devHz: [] });
    expect(data.tones[0]?.driftHz).toBe(0);
    expect(data.tones[1]?.driftHz).toBe(0);
  });
});

describe('amplitudeAt', () => {
  const data = loadTones(syntheticTones);

  it('reads a frame centre exactly', () => {
    expect(amplitudeAt(data, 0, 2)).toBeCloseTo(0.1, 6);
    expect(amplitudeAt(data, 1, 2)).toBeCloseTo(0, 6);
  });

  it('interpolates between frames', () => {
    expect(amplitudeAt(data, 0, 2.25)).toBeCloseTo(0.3, 6);
  });

  it('clamps before the first frame and after the last', () => {
    expect(amplitudeAt(data, 0, -10)).toBeCloseTo(0.1, 6);
    expect(amplitudeAt(data, 0, 1000)).toBeCloseTo(0.5, 6);
    expect(amplitudeAt(data, 1, 1000)).toBeCloseTo(0.8, 6);
  });

  it('reads zero for an out-of-range tone index', () => {
    expect(amplitudeAt(data, 9999, 2)).toBe(0);
  });
});

describe('seedConstants', () => {
  const data = loadTones(syntheticTones);

  it('produces a full set of per-tone and per-warp-band constants', () => {
    const constants = seedConstants(0, data);
    expect(constants.tones).toHaveLength(6);
    expect(constants.warpBands).toHaveLength(6);
    expect(constants.tones[2]?.weight).toBeCloseTo(1, 6);
  });

  it('offsets angles and phases when seeded', () => {
    const unseeded = seedConstants(0, data);
    const seeded = seedConstants(7, data);
    expect(seeded.tones[0]?.phase).not.toBe(unseeded.tones[0]?.phase);
    expect(seeded.tones[0]?.directionCos).not.toBe(unseeded.tones[0]?.directionCos);
  });
});

describe('frameUniforms', () => {
  const data = loadTones(syntheticTones);
  const constants = seedConstants(0, data);

  it('weights amplitudes into strengths and fixes bed-tone strength', () => {
    const { tones } = frameUniforms(data, constants, 2, 0);
    expect(tones).toHaveLength(6);
    expect(tones[0]?.strength).toBeCloseTo(0.1 * Math.sqrt(192 / 100), 6);
    expect(tones[2]?.strength).toBeCloseTo(0.45, 6);
  });

  it('leaves inactive tones unphased and drifts active ones over time', () => {
    const early = frameUniforms(data, constants, 2, 0);
    const late = frameUniforms(data, constants, 12, 0);
    expect(early.tones[1]?.phase).toBe(0);
    expect(late.tones[0]?.phase).not.toBe(early.tones[0]?.phase);
    expect(late.tones[2]?.phase).toBe(early.tones[2]?.phase);
  });

  it('reads amplitude on the mastered timeline offset back from the drift clock', () => {
    const aligned = frameUniforms(data, constants, 2.25, 0.25);
    const unshifted = frameUniforms(data, constants, 2.25, 0);
    expect(aligned.tones[0]?.strength).toBeCloseTo(0.1 * Math.sqrt(192 / 100), 6);
    expect(unshifted.tones[0]?.strength).toBeCloseTo(0.3 * Math.sqrt(192 / 100), 6);
  });

  it('keeps the field scale above its noise floor', () => {
    const { fieldSigma } = frameUniforms(data, constants, 2, 0);
    expect(fieldSigma).toBeGreaterThan(0);
  });
});

describe('full pipeline on the Cosmos tone timeline', () => {
  const data = loadTones(rawTones as RawTones);

  it('loads the recorded tone set', () => {
    expect(data.performedToneCount).toBe(34);
    expect(data.toneCount).toBe(38);
    expect(data.amplitudeBytes).toHaveLength(data.frameCount * data.performedToneCount);
  });

  it('renders stable uniforms for the cover frame (seed 7, drift clock 25:00)', () => {
    const { tones, fieldSigma } = frameUniforms(data, seedConstants(7, data), 1500);
    const activeCount = tones.filter(tone => tone.strength > ACTIVE_THRESHOLD).length;
    expect({
      activeCount,
      fieldSigma: Number(fieldSigma.toFixed(4)),
      strength0: Number((tones[0]?.strength ?? 0).toFixed(4)),
      phase0: Number((tones[0]?.phase ?? 0).toFixed(4)),
    }).toMatchInlineSnapshot(`
      {
        "activeCount": 16,
        "fieldSigma": 2.0452,
        "phase0": 0,
        "strength0": 0,
      }
    `);
  });
});
