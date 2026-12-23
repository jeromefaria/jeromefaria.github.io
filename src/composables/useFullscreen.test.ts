import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, ref } from 'vue';

import type { FullscreenControls } from './useFullscreen';
import { useFullscreen } from './useFullscreen';

const originalRequestFullscreen = HTMLElement.prototype.requestFullscreen;
const originalExitFullscreen = document.exitFullscreen;
const requestFullscreen = vi.fn(() => Promise.resolve());
const exitFullscreen = vi.fn(() => Promise.resolve());

const setFullscreenEnabled = (value: boolean): void => {
  Object.defineProperty(document, 'fullscreenEnabled', { value, configurable: true });
};

const setFullscreenElement = (element: Element | null): void => {
  Object.defineProperty(document, 'fullscreenElement', { value: element, configurable: true });
};

const fireFullscreenChange = (): void => {
  document.dispatchEvent(new Event('fullscreenchange'));
};

const mountFullscreen = () => {
  let controls!: FullscreenControls;
  const wrapper = mount(defineComponent({
    setup() {
      const target = ref<HTMLElement | null>(null);
      controls = useFullscreen(target);
      return () => h('div', { ref: target });
    },
  }));
  return { wrapper, getControls: () => controls };
};

describe('useFullscreen', () => {
  beforeEach(() => {
    HTMLElement.prototype.requestFullscreen = requestFullscreen;
    document.exitFullscreen = exitFullscreen;
    requestFullscreen.mockClear();
    exitFullscreen.mockClear();
    setFullscreenEnabled(true);
    setFullscreenElement(null);
  });

  afterEach(() => {
    HTMLElement.prototype.requestFullscreen = originalRequestFullscreen;
    document.exitFullscreen = originalExitFullscreen;
  });

  it('reports support from the Fullscreen API availability', async () => {
    const { getControls } = mountFullscreen();
    await flushPromises();
    expect(getControls().isSupported.value).toBe(true);
  });

  it('reports no support when the Fullscreen API is unavailable', async () => {
    setFullscreenEnabled(false);
    const { getControls } = mountFullscreen();
    await flushPromises();
    expect(getControls().isSupported.value).toBe(false);
  });

  it('requests fullscreen on the target when not yet fullscreen', async () => {
    const { getControls } = mountFullscreen();
    await flushPromises();
    await getControls().toggle();
    expect(requestFullscreen).toHaveBeenCalled();
    expect(exitFullscreen).not.toHaveBeenCalled();
  });

  it('requests fullscreen on the document element when no target is given', async () => {
    let controls!: FullscreenControls;
    mount(defineComponent({
      setup() {
        controls = useFullscreen();
        return () => h('div');
      },
    }));
    await flushPromises();
    await controls.toggle();
    expect(requestFullscreen).toHaveBeenCalledTimes(1);
    expect(requestFullscreen.mock.instances[0]).toBe(document.documentElement);
  });

  it('exits fullscreen on toggle when already fullscreen', async () => {
    const { getControls } = mountFullscreen();
    await flushPromises();
    setFullscreenElement(document.body);
    await getControls().toggle();
    expect(exitFullscreen).toHaveBeenCalled();
    expect(requestFullscreen).not.toHaveBeenCalled();
  });

  it('tracks fullscreen state on fullscreenchange', async () => {
    const { getControls } = mountFullscreen();
    await flushPromises();
    setFullscreenElement(document.body);
    fireFullscreenChange();
    expect(getControls().isFullscreen.value).toBe(true);
    setFullscreenElement(null);
    fireFullscreenChange();
    expect(getControls().isFullscreen.value).toBe(false);
  });

  it('recovers state without throwing when the request is rejected', async () => {
    requestFullscreen.mockRejectedValueOnce(new Error('denied'));
    const { getControls } = mountFullscreen();
    await flushPromises();
    await expect(getControls().toggle()).resolves.toBeUndefined();
    expect(getControls().isFullscreen.value).toBe(false);
  });

  it('stops tracking after unmount', async () => {
    const { wrapper, getControls } = mountFullscreen();
    await flushPromises();
    wrapper.unmount();
    setFullscreenElement(document.body);
    fireFullscreenChange();
    expect(getControls().isFullscreen.value).toBe(false);
  });
});
