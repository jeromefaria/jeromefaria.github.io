import type { RawTones, TonesData } from './field';
import { loadTones } from './field';

let cached: Promise<TonesData> | null = null;

export const loadCosmosTones = (): Promise<TonesData> => {
  cached ??= import('@/data/cosmos/tones.json').then(module => loadTones(module.default as RawTones));
  return cached;
};
