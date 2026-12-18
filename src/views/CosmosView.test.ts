import { afterEach, describe, expect, it, vi } from 'vitest';

import { releaseById } from '@/data/works';
import { mountView } from '@/test-support/viewHarness';
import type { Release } from '@/types';

const overrides = vi.hoisted(() => ({ findRelease: null as null | (() => Release | undefined) }));

vi.mock('@/utils/releasePermalink', async importOriginal => {
  const actual = await importOriginal<typeof import('@/utils/releasePermalink')>();
  return {
    ...actual,
    findRelease: (id: string) => (overrides.findRelease ? overrides.findRelease() : actual.findRelease(id)),
  };
});

const CosmosView = (await import('./CosmosView.vue')).default;

describe('CosmosView', () => {
  afterEach(() => {
    overrides.findRelease = null;
  });

  it('renders the visualiser with the cover art as the WebGL fallback', async () => {
    const wrapper = await mountView(CosmosView, '/cosmos');

    expect(wrapper.find('.cosmos').exists()).toBe(true);
    expect(wrapper.find('.cosmos__cover').exists()).toBe(true);
  });

  it('renders NotFound when the Cosmos release is missing', async () => {
    overrides.findRelease = () => undefined;
    const wrapper = await mountView(CosmosView, '/cosmos');

    expect(wrapper.find('.cosmos').exists()).toBe(false);
    expect(wrapper.find('.not-found').exists()).toBe(true);
  });

  it('omits the head image when the release has no cover art', async () => {
    const cosmos = releaseById.get('cosmos');
    expect(cosmos).toBeDefined();
    const { coverImage: _coverImage, ...withoutCover } = cosmos as Release & { coverImage: string };
    overrides.findRelease = () => withoutCover;

    const wrapper = await mountView(CosmosView, '/cosmos');

    expect(wrapper.find('.cosmos').exists()).toBe(true);
    expect(wrapper.find('.cosmos__cover').exists()).toBe(false);
  });
});
