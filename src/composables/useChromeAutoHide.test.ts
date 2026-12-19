import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent } from 'vue';

import { useChromeAutoHide } from './useChromeAutoHide';
import { IDLE_REVEAL_DELAY_MS } from './useIdleReveal';

const IDLE_CLASS = 'cosmos-chrome-idle';
const IDLE_DELAY_MS = IDLE_REVEAL_DELAY_MS;

const Host = defineComponent({
  setup() {
    useChromeAutoHide();
    return () => null;
  },
});

const isIdle = (): boolean => document.body.classList.contains(IDLE_CLASS);

describe('useChromeAutoHide', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.className = '';
  });

  it('reveals the chrome on mount and hides it after the idle delay', () => {
    const wrapper = mount(Host);
    expect(isIdle()).toBe(false);

    vi.advanceTimersByTime(IDLE_DELAY_MS);
    expect(isIdle()).toBe(true);

    wrapper.unmount();
  });

  it('re-reveals the chrome on activity and restarts the idle timer', () => {
    const wrapper = mount(Host);
    vi.advanceTimersByTime(IDLE_DELAY_MS);
    expect(isIdle()).toBe(true);

    window.dispatchEvent(new Event('pointermove'));
    expect(isIdle()).toBe(false);

    vi.advanceTimersByTime(IDLE_DELAY_MS);
    expect(isIdle()).toBe(true);

    wrapper.unmount();
  });

  it('removes the listeners and the idle class on unmount', () => {
    const wrapper = mount(Host);
    vi.advanceTimersByTime(IDLE_DELAY_MS);
    expect(isIdle()).toBe(true);

    wrapper.unmount();
    expect(isIdle()).toBe(false);

    window.dispatchEvent(new Event('pointermove'));
    vi.advanceTimersByTime(IDLE_DELAY_MS);
    expect(isIdle()).toBe(false);
  });
});
