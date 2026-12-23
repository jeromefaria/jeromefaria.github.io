import { afterEach, describe, expect, it, vi } from 'vitest';
import { reactive } from 'vue';

import { useCosmosSeed } from './useCosmosSeed';

const mockRoute = reactive<{ query: Record<string, string | string[] | null> }>({ query: {} });

vi.mock('vue-router', () => ({ useRoute: () => mockRoute }));

describe('useCosmosSeed', () => {
  afterEach(() => {
    mockRoute.query = {};
    vi.restoreAllMocks();
  });

  it('reads an explicit seed from the query', () => {
    mockRoute.query = { seed: '7' };
    expect(useCosmosSeed().value).toBe(7);
  });

  it('keeps seed zero reachable', () => {
    mockRoute.query = { seed: '0' };
    expect(useCosmosSeed().value).toBe(0);
  });

  it('falls back to a stable random seed when the query is absent', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const seed = useCosmosSeed();
    expect(seed.value).toBe(501);
    expect(seed.value).toBe(501);
  });

  it('rejects a non-numeric seed', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    mockRoute.query = { seed: 'nope' };
    expect(useCosmosSeed().value).toBe(1);
  });

  it('rejects a negative seed', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    mockRoute.query = { seed: '-4' };
    expect(useCosmosSeed().value).toBe(1);
  });

  it('ignores a repeated-parameter array', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    mockRoute.query = { seed: ['1', '2'] };
    expect(useCosmosSeed().value).toBe(1);
  });

  it('tracks query changes reactively', () => {
    mockRoute.query = { seed: '3' };
    const seed = useCosmosSeed();
    expect(seed.value).toBe(3);
    mockRoute.query = { seed: '9' };
    expect(seed.value).toBe(9);
  });
});
