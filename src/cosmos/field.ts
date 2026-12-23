export const TAU = 6.28318530718;

export const GEN_WIDTH = 320;
export const GEN_HEIGHT = 180;
export const SPATIAL_FREQUENCY_SCALE = 1.5;
export const WARP_STRENGTH = 0.14;
export const CONTRAST_GAIN = 1.2;
export const PALETTE_LOW = 0.27;
export const PALETTE_HIGH = 0.81;
export const SIGMA_REFERENCE = 1.9;
export const DRIFT_RATE = 0.03;
export const BLUR_FRACTION = 0.075;
export const DRIFT_OFFSET_SECONDS = 22.0;
export const ACTIVE_THRESHOLD = 0.01;
export const WARP_BAND_COUNT = 6;

export const PALETTE_STOPS = [
  { position: 0.0, r: 10, g: 6, b: 48 },
  { position: 0.16, r: 38, g: 17, b: 113 },
  { position: 0.3, r: 5, g: 13, b: 132 },
  { position: 0.44, r: 59, g: 44, b: 208 },
  { position: 0.58, r: 113, g: 50, b: 213 },
  { position: 0.7, r: 187, g: 47, b: 210 },
  { position: 0.82, r: 239, g: 24, b: 187 },
  { position: 0.92, r: 211, g: 140, b: 255 },
  { position: 1.0, r: 246, g: 205, b: 255 },
] as const;

interface PaletteStop {
  position: number;
  r: number;
  g: number;
  b: number;
}

const FIRST_STOP: PaletteStop = PALETTE_STOPS[0];
const BED_FREQUENCIES = [192, 256, 280, 288];
const BED_AMPLITUDE = 0.45;
const REFERENCE_FREQUENCY = 192;

export interface RawTones {
  amp_u8_b64: string;
  frames: number;
  tones: number[];
  ampScale: number;
  firstFrameCentreSeconds: number;
  hopSeconds: number;
  devHz: number[];
}

export interface ToneSample {
  frequency: number;
  driftHz: number;
}

export interface TonesData {
  amplitudeBytes: Uint8Array;
  frameCount: number;
  performedToneCount: number;
  amplitudeScale: number;
  firstFrameCentreSeconds: number;
  hopSeconds: number;
  tones: ToneSample[];
  toneCount: number;
}

export interface ToneConstant {
  spatialFrequency: number;
  directionCos: number;
  directionSin: number;
  phase: number;
  weight: number;
  driftHz: number;
}

export interface WarpBand {
  frequency: number;
  cos: number;
  sin: number;
  phase: number;
}

export interface SeedConstants {
  tones: ToneConstant[];
  warpBands: WarpBand[];
}

export interface ToneState {
  strength: number;
  phase: number;
}

export interface FrameUniforms {
  tones: ToneState[];
  fieldSigma: number;
}

export const hashToUnitInterval = (seedValue: number): number => {
  let state = seedValue >>> 0;
  state ^= state >>> 16;
  state = Math.imul(state, 0x7feb352d) >>> 0;
  state ^= state >>> 15;
  state = Math.imul(state, 0x846ca68b) >>> 0;
  state ^= state >>> 16;
  return (state & 0xffffff) / 16777216;
};

export const paletteColor = (position: number): [number, number, number] => {
  const clamped = position < 0 ? 0 : position > 1 ? 1 : position;
  let lower: PaletteStop = FIRST_STOP;
  let upper: PaletteStop = FIRST_STOP;
  for (const stop of PALETTE_STOPS) {
    if (stop.position <= clamped) lower = stop;
    if (stop.position >= clamped) {
      upper = stop;
      break;
    }
  }
  if (upper.position === lower.position) return [lower.r, lower.g, lower.b];
  const span = (clamped - lower.position) / (upper.position - lower.position);
  const eased = span * span * (3 - 2 * span);
  return [
    lower.r + eased * (upper.r - lower.r),
    lower.g + eased * (upper.g - lower.g),
    lower.b + eased * (upper.b - lower.b),
  ];
};

const decodeBase64 = (base64: string): Uint8Array => {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
};

export const loadTones = (raw: RawTones): TonesData => {
  const performed = raw.tones.map((frequency, index) => ({ frequency, driftHz: raw.devHz[index] ?? 0 }));
  const tones = [...performed, ...BED_FREQUENCIES.map(frequency => ({ frequency, driftHz: 0 }))];
  return {
    amplitudeBytes: decodeBase64(raw.amp_u8_b64),
    frameCount: raw.frames,
    performedToneCount: raw.tones.length,
    amplitudeScale: raw.ampScale,
    firstFrameCentreSeconds: raw.firstFrameCentreSeconds,
    hopSeconds: raw.hopSeconds,
    tones,
    toneCount: tones.length,
  };
};

export const seedConstants = (seed: number, data: TonesData): SeedConstants => {
  const angleOffset = seed ? hashToUnitInterval((77 + seed * 13) >>> 0) * TAU : 0;
  const warpAngleOffset = seed ? hashToUnitInterval((55 + seed * 17) >>> 0) * TAU : 0;
  const tones = data.tones.map((tone, index) => {
    const angle = (index * 137.50776 * TAU) / 360 + angleOffset;
    return {
      spatialFrequency: (TAU * SPATIAL_FREQUENCY_SCALE * tone.frequency) / REFERENCE_FREQUENCY,
      directionCos: Math.cos(angle),
      directionSin: Math.sin(angle),
      phase: TAU * hashToUnitInterval((1234 + index * 31 + seed * 104729) >>> 0),
      weight: Math.sqrt(REFERENCE_FREQUENCY / tone.frequency),
      driftHz: tone.driftHz,
    };
  });
  const warpBands = data.tones.slice(0, WARP_BAND_COUNT).map((reference, band) => {
    const angle = ((band * 61 + 17) * TAU) / 360 + warpAngleOffset;
    return {
      frequency: TAU * (0.7 + 0.35 * band) * (reference.frequency / REFERENCE_FREQUENCY),
      cos: Math.cos(angle),
      sin: Math.sin(angle),
      phase: TAU * hashToUnitInterval((131 + band * 7 + 5 + seed * 7919) >>> 0),
    };
  });
  return { tones, warpBands };
};

export const amplitudeAt = (data: TonesData, tone: number, timeSeconds: number): number => {
  const { amplitudeBytes, frameCount, performedToneCount, amplitudeScale, firstFrameCentreSeconds, hopSeconds } = data;
  let framePosition = (timeSeconds - firstFrameCentreSeconds) / hopSeconds;
  if (framePosition <= 0) framePosition = 0;
  if (framePosition >= frameCount - 1) framePosition = frameCount - 1;
  const frameLow = Math.floor(framePosition);
  const frameHigh = Math.min(frameLow + 1, frameCount - 1);
  const fraction = framePosition - frameLow;
  const amplitudeLow = (amplitudeBytes[frameLow * performedToneCount + tone] ?? 0) / amplitudeScale;
  const amplitudeHigh = (amplitudeBytes[frameHigh * performedToneCount + tone] ?? 0) / amplitudeScale;
  return amplitudeLow + (amplitudeHigh - amplitudeLow) * fraction;
};

export const frameUniforms = (
  data: TonesData,
  constants: SeedConstants,
  driftTimeSeconds: number,
  driftOffset = DRIFT_OFFSET_SECONDS,
): FrameUniforms => {
  const { performedToneCount } = data;
  // eslint-disable-next-line local/no-comments -- irreducible dual-timeline gotcha
  // SPEC §6: the drift clock runs on the old 1920s-cut timeline, while amplitude is read on the mastered timeline, which trails it by DRIFT_OFFSET_SECONDS.
  const amplitudeTime = driftTimeSeconds - driftOffset;
  let amplitudeEnergy = 0;
  const tones = constants.tones.map((tone, index) => {
    const amplitude = index < performedToneCount ? amplitudeAt(data, index, amplitudeTime) : BED_AMPLITUDE;
    const strength = amplitude * tone.weight;
    const active = strength > ACTIVE_THRESHOLD;
    if (active) amplitudeEnergy += 0.5 * strength * strength;
    const phase = active ? tone.phase + TAU * DRIFT_RATE * tone.driftHz * driftTimeSeconds : 0;
    return { strength, phase };
  });
  const fieldSigma = Math.sqrt(Math.max(Math.sqrt(amplitudeEnergy), 0.3) * SIGMA_REFERENCE);
  return { tones, fieldSigma };
};
