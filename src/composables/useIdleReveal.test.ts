import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick, ref } from 'vue';

import { IDLE_REVEAL_DELAY_MS, useIdleReveal } from './useIdleReveal';

const mountHost = (enabled = ref(true)) => {
  const state = { isIdle: ref(false) };

  const Host = defineComponent({
    setup() {
      state.isIdle = useIdleReveal(IDLE_REVEAL_DELAY_MS, enabled).isIdle;
      return () => null;
    },
  });

  const wrapper = mount(Host);

  return { wrapper, enabled, state };
};

describe('useIdleReveal', () => {
  beforeEach(() => vi.useFakeTimers());

  afterEach(() => vi.useRealTimers());

  it('reveals on mount and goes idle after the delay', () => {
    const { wrapper, state } = mountHost();
    expect(state.isIdle.value).toBe(false);

    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(true);

    wrapper.unmount();
  });

  it('wakes on activity and restarts the idle timer', () => {
    const { wrapper, state } = mountHost();
    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(true);

    window.dispatchEvent(new Event('pointermove'));
    expect(state.isIdle.value).toBe(false);

    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(true);

    wrapper.unmount();
  });

  it('stays awake while disabled and starts once enabled', async () => {
    const enabled = ref(false);
    const { wrapper, state } = mountHost(enabled);

    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(false);

    enabled.value = true;
    await nextTick();
    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(true);

    enabled.value = false;
    await nextTick();
    expect(state.isIdle.value).toBe(false);

    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(false);

    wrapper.unmount();
  });

  it('stops idling after unmount', () => {
    const { wrapper, state } = mountHost();
    wrapper.unmount();

    window.dispatchEvent(new Event('pointermove'));
    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    expect(state.isIdle.value).toBe(false);
  });
});
