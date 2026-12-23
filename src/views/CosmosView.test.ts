import { flushPromises } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import CosmosVisualiser from '@/components/CosmosVisualiser.vue';
import { getMediaElement, play, seek, setLoop, stop, usePlayer } from '@/composables/usePlayer';
import { getReleaseAudio } from '@/data/audio';
import { releaseById } from '@/data/works';
import { mountView } from '@/test-support/viewHarness';
import type { Release } from '@/types';

const COSMOS_TRACK_KEY = 'BRQN010/01-cosmos.m4a';

const overrides = vi.hoisted(() => ({ findRelease: null as null | (() => Release | undefined) }));

const originalRequestFullscreen = HTMLElement.prototype.requestFullscreen;

const setFullscreenEnabled = (value: boolean): void => {
  Object.defineProperty(document, 'fullscreenEnabled', { value, configurable: true });
};

vi.mock('@/utils/releasePermalink', async importOriginal => {
  const actual = await importOriginal<typeof import('@/utils/releasePermalink')>();
  return {
    ...actual,
    findRelease: (id: string) => (overrides.findRelease ? overrides.findRelease() : actual.findRelease(id)),
  };
});

const CosmosView = (await import('./CosmosView.vue')).default;

describe('CosmosView', () => {
  beforeEach(() => {
    HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = vi.fn();
    HTMLMediaElement.prototype.load = vi.fn();
  });

  afterEach(() => {
    stop();
    setLoop(false);
    overrides.findRelease = null;
    setFullscreenEnabled(false);
    Object.defineProperty(document, 'fullscreenElement', { value: null, configurable: true });
    HTMLElement.prototype.requestFullscreen = originalRequestFullscreen;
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

  it('shows the fullscreen control when the Fullscreen API is available', async () => {
    setFullscreenEnabled(true);
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    const button = wrapper.find('.cosmos__fullscreen');
    expect(button.exists()).toBe(true);
    expect(button.attributes('aria-label')).toBe('Enter fullscreen');
  });

  it('hides the fullscreen control when the Fullscreen API is unavailable', async () => {
    setFullscreenEnabled(false);
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    expect(wrapper.find('.cosmos__fullscreen').exists()).toBe(false);
  });

  it('requests fullscreen when the control is clicked', async () => {
    setFullscreenEnabled(true);
    const requestFullscreen = vi.fn(() => Promise.resolve());
    HTMLElement.prototype.requestFullscreen = requestFullscreen;
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    await wrapper.find('.cosmos__fullscreen').trigger('click');

    expect(requestFullscreen).toHaveBeenCalled();
  });

  it('swaps the control label to exit while fullscreen is active', async () => {
    setFullscreenEnabled(true);
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    Object.defineProperty(document, 'fullscreenElement', {
      value: wrapper.find('.cosmos').element,
      configurable: true,
    });
    document.dispatchEvent(new Event('fullscreenchange'));
    await flushPromises();

    expect(wrapper.find('.cosmos__fullscreen').attributes('aria-label')).toBe('Exit fullscreen');
  });

  it('omits the WebGL fallback cover when the release has no cover art', async () => {
    const cosmos = releaseById.get('cosmos');
    expect(cosmos).toBeDefined();
    const { coverImage: _coverImage, ...withoutCover } = cosmos as Release & { coverImage: string };
    overrides.findRelease = () => withoutCover;

    const wrapper = await mountView(CosmosView, '/cosmos');

    expect(wrapper.find('.cosmos').exists()).toBe(true);
    expect(wrapper.find('.cosmos__cover').exists()).toBe(false);
  });

  it('renders a playback control that starts the Cosmos track', async () => {
    const wrapper = await mountView(CosmosView, '/cosmos');

    const button = wrapper.find('.cosmos__playback');
    expect(button.exists()).toBe(true);
    expect(button.attributes('aria-label')).toContain('Play');

    await button.trigger('click');
    await flushPromises();

    expect(usePlayer().currentTrack.value?.key).toBe(COSMOS_TRACK_KEY);
  });

  it('toggles playback while the Cosmos track is active', async () => {
    await play(getReleaseAudio('cosmos'), 0);
    getMediaElement().dispatchEvent(new Event('playing'));
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    const button = wrapper.find('.cosmos__playback');
    expect(button.attributes('aria-label')).toBe('Pause');

    await button.trigger('click');

    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });

  it('renders the tone reveal hidden by default and toggles it on', async () => {
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    const panel = wrapper.find('.cosmos__reveal');
    const toggle = wrapper.find('.cosmos__reveal-toggle');
    expect(panel.exists()).toBe(true);
    expect(toggle.exists()).toBe(true);
    expect(toggle.attributes('aria-label')).toBe('Reveal the tones');
    expect(toggle.attributes('aria-pressed')).toBe('false');
    expect(panel.classes()).not.toContain('cosmos__reveal--on');

    await toggle.trigger('click');

    expect(toggle.attributes('aria-label')).toBe('Hide the tones');
    expect(toggle.attributes('aria-pressed')).toBe('true');
    expect(wrapper.find('.cosmos__reveal').classes()).toContain('cosmos__reveal--on');
  });

  it('positions the reveal toggle on its own when fullscreen is unavailable', async () => {
    setFullscreenEnabled(false);
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();

    expect(wrapper.find('.cosmos__reveal-toggle--solo').exists()).toBe(true);
  });

  it('loops the Cosmos track while the visualiser is open', async () => {
    await play(getReleaseAudio('cosmos'), 0);
    await mountView(CosmosView, '/cosmos');
    await flushPromises();

    expect(getMediaElement().loop).toBe(true);
  });

  it('stops looping when the visualiser is left', async () => {
    await play(getReleaseAudio('cosmos'), 0);
    const wrapper = await mountView(CosmosView, '/cosmos');
    await flushPromises();
    expect(getMediaElement().loop).toBe(true);

    wrapper.unmount();

    expect(getMediaElement().loop).toBe(false);
  });

  it('does not loop when no Cosmos track is playing', async () => {
    await mountView(CosmosView, '/cosmos');
    await flushPromises();

    expect(getMediaElement().loop).toBe(false);
  });

  it('feeds the field the audio time only while the Cosmos track is active', async () => {
    const wrapper = await mountView(CosmosView, '/cosmos');
    const timeSource = wrapper.findComponent(CosmosVisualiser).props('timeSource') as () => number | null;

    expect(timeSource()).toBeNull();

    await play(getReleaseAudio('cosmos'), 0);
    await flushPromises();
    expect(timeSource()).toBe(0);

    seek(30);
    expect(timeSource()).toBe(30);
  });
});
