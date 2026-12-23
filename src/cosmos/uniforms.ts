import type { FrameUniforms, SeedConstants } from './field';
import { PALETTE_STOPS } from './field';

export interface SeedUniforms {
  toneStatic: Float32Array;
  warpBands: Float32Array;
}

export interface FrameFieldUniforms {
  toneFrame: Float32Array;
  fieldSigma: number;
}

export const paletteStopPositions = (): Float32Array => Float32Array.from(PALETTE_STOPS, stop => stop.position);

export const paletteStopColors = (): Float32Array =>
  Float32Array.from(PALETTE_STOPS.flatMap(stop => [stop.r, stop.g, stop.b]));

export const packSeedUniforms = (constants: SeedConstants): SeedUniforms => {
  const toneStatic = new Float32Array(constants.tones.length * 4);
  constants.tones.forEach((tone, index) => {
    toneStatic[index * 4] = tone.spatialFrequency;
    toneStatic[index * 4 + 1] = tone.directionCos;
    toneStatic[index * 4 + 2] = tone.directionSin;
  });
  const warpBands = new Float32Array(constants.warpBands.length * 4);
  constants.warpBands.forEach((band, index) => {
    warpBands[index * 4] = band.frequency;
    warpBands[index * 4 + 1] = band.cos;
    warpBands[index * 4 + 2] = band.sin;
    warpBands[index * 4 + 3] = band.phase;
  });
  return { toneStatic, warpBands };
};

export const packFrameUniforms = (frame: FrameUniforms): FrameFieldUniforms => {
  const toneFrame = new Float32Array(frame.tones.length * 4);
  frame.tones.forEach((tone, index) => {
    toneFrame[index * 4] = tone.strength;
    toneFrame[index * 4 + 1] = tone.phase;
  });
  return { toneFrame, fieldSigma: frame.fieldSigma };
};
