import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, ref } from 'vue';

import type { CosmosRevealControls } from './useCosmosReveal';
import { useCosmosReveal } from './useCosmosReveal';

interface MockContext {
  clearRect: ReturnType<typeof vi.fn>;
  fillRect: ReturnType<typeof vi.fn>;
  createLinearGradient: ReturnType<typeof vi.fn>;
  fillStyle: string | CanvasGradient;
}

let context: MockContext;
let rafCallbacks: FrameRequestCallback[] = [];
let requestFrame: ReturnType<typeof vi.fn>;
let cancelFrame: ReturnType<typeof vi.fn>;
let returnContext = true;

const originalGetContext = HTMLCanvasElement.prototype.getContext;
const originalRequestFrame = globalThis.requestAnimationFrame;
const originalCancelFrame = globalThis.cancelAnimationFrame;

const advanceFrame = (): void => {
  const pending = rafCallbacks;
  rafCallbacks = [];
  for (const callback of pending) callback(performance.now());
};

const settle = async (): Promise<void> => {
  for (let round = 0; round < 5; round += 1) {
    await flushPromises();
    await new Promise(resolve => setTimeout(resolve));
  }
};

let motionChangeListeners: Array<() => void> = [];
let reducedMotionMatches = false;

const setReducedMotion = (matches: boolean): void => {
  reducedMotionMatches = matches;
  motionChangeListeners = [];
  window.matchMedia = ((query: string) => ({
    get matches() {
      return reducedMotionMatches;
    },
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: (_type: string, listener: () => void) => {
      motionChangeListeners.push(listener);
    },
    removeEventListener: (_type: string, listener: () => void) => {
      motionChangeListeners = motionChangeListeners.filter(entry => entry !== listener);
    },
    dispatchEvent: () => true,
  })) as unknown as typeof window.matchMedia;
};

const fireReducedMotionChange = (matches: boolean): void => {
  reducedMotionMatches = matches;
  for (const listener of [...motionChangeListeners]) listener();
};

const setVisibility = (state: DocumentVisibilityState): void => {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
};

const mountReveal = (
  visibleRef = ref(true),
  timeSource: () => number | null = () => 30,
  renderCanvas = true,
) => {
  let controls!: CosmosRevealControls;
  const wrapper = mount(defineComponent({
    setup() {
      const canvasRef = ref<HTMLCanvasElement | null>(null);
      controls = useCosmosReveal(canvasRef, { visible: () => visibleRef.value, timeSource });
      return () => {
        if (!renderCanvas) return h('div');
        return h('canvas', {
          ref: canvasRef,
          style: 'width: 400px; height: 92px;',
        });
      };
    },
  }));
  const canvas = wrapper.find('canvas');
  if (canvas.exists()) {
    Object.defineProperty(canvas.element, 'clientWidth', { value: 400, configurable: true });
    Object.defineProperty(canvas.element, 'clientHeight', { value: 92, configurable: true });
  }
  return { wrapper, getControls: () => controls, visibleRef };
};

describe('useCosmosReveal', () => {
  beforeAll(async () => {
    await import('@/data/cosmos/tones.json');
  });

  beforeEach(() => {
    rafCallbacks = [];
    returnContext = true;
    context = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() }) as unknown as CanvasGradient),
      fillStyle: '',
    };
    HTMLCanvasElement.prototype.getContext = vi.fn(() =>
      (returnContext ? context : null)) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    requestFrame = vi.fn((callback: FrameRequestCallback) => rafCallbacks.push(callback));
    cancelFrame = vi.fn();
    globalThis.requestAnimationFrame = window.requestAnimationFrame = requestFrame as unknown as typeof requestAnimationFrame;
    globalThis.cancelAnimationFrame = window.cancelAnimationFrame = cancelFrame as unknown as typeof cancelAnimationFrame;
    setReducedMotion(false);
    setVisibility('visible');
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    globalThis.requestAnimationFrame = window.requestAnimationFrame = originalRequestFrame;
    globalThis.cancelAnimationFrame = window.cancelAnimationFrame = originalCancelFrame;
  });

  it('draws the heatmap and the playhead cursor while visible', async () => {
    mountReveal();
    await settle();

    expect(context.fillRect).toHaveBeenCalled();
    expect(context.createLinearGradient).toHaveBeenCalled();
    expect(requestFrame).toHaveBeenCalled();
  });

  it('exposes the piece duration once the tones load', async () => {
    const { getControls } = mountReveal();
    await settle();

    expect(getControls().durationSeconds.value).toBeCloseTo(1845.5, 1);
  });

  it('tracks the playback position in whole seconds', async () => {
    const { getControls } = mountReveal(ref(true), () => 42.7);
    await settle();

    expect(getControls().positionSeconds.value).toBe(42);
  });

  it('reports a zero position when there is no audio time', async () => {
    const { getControls } = mountReveal(ref(true), () => null);
    await settle();

    expect(getControls().positionSeconds.value).toBe(0);
  });

  it('keeps the heatmap static with no cursor when there is no audio time', async () => {
    mountReveal(ref(true), () => null);
    await settle();

    expect(context.fillRect).toHaveBeenCalled();
    expect(context.createLinearGradient).not.toHaveBeenCalled();
  });

  it('does not draw while hidden', async () => {
    mountReveal(ref(false));
    await settle();

    expect(context.fillRect).not.toHaveBeenCalled();
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('starts drawing when it becomes visible', async () => {
    const { visibleRef } = mountReveal(ref(false));
    await settle();
    expect(requestFrame).not.toHaveBeenCalled();

    visibleRef.value = true;
    await flushPromises();

    expect(requestFrame).toHaveBeenCalled();
  });

  it('paints a single static frame under reduced motion', async () => {
    setReducedMotion(true);
    mountReveal();
    await settle();

    expect(context.fillRect).toHaveBeenCalled();
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('keeps animating frame after frame', async () => {
    mountReveal();
    await settle();
    const before = context.clearRect.mock.calls.length;
    advanceFrame();

    expect(context.clearRect.mock.calls.length).toBeGreaterThan(before);
  });

  it('pauses when the tab hides and resumes when it shows', async () => {
    mountReveal();
    await settle();
    requestFrame.mockClear();

    setVisibility('hidden');
    expect(cancelFrame).toHaveBeenCalled();

    setVisibility('visible');
    expect(requestFrame).toHaveBeenCalled();
  });

  it('freezes on a static frame when reduced motion turns on mid-session', async () => {
    mountReveal();
    await settle();
    cancelFrame.mockClear();
    const before = context.clearRect.mock.calls.length;

    fireReducedMotionChange(true);

    expect(cancelFrame).toHaveBeenCalled();
    expect(context.clearRect.mock.calls.length).toBeGreaterThan(before);
  });

  it('redraws a static frame on resize when the loop is idle', async () => {
    setReducedMotion(true);
    mountReveal();
    await settle();
    const before = context.clearRect.mock.calls.length;

    window.dispatchEvent(new Event('resize'));

    expect(context.clearRect.mock.calls.length).toBeGreaterThan(before);
  });

  it('skips the resize redraw while the loop is running', async () => {
    mountReveal();
    await settle();
    const before = context.clearRect.mock.calls.length;

    window.dispatchEvent(new Event('resize'));

    expect(context.clearRect.mock.calls.length).toBe(before);
  });

  it('gives up quietly when the 2D context is unavailable', async () => {
    returnContext = false;
    mountReveal();
    await settle();

    expect(context.fillRect).not.toHaveBeenCalled();
  });

  it('no-ops when no canvas is mounted', async () => {
    mountReveal(ref(true), () => 30, false);
    await settle();

    expect(context.fillRect).not.toHaveBeenCalled();
  });

  it('stops animating and detaches listeners on unmount', async () => {
    const { wrapper } = mountReveal();
    await settle();

    wrapper.unmount();
    expect(cancelFrame).toHaveBeenCalled();

    const framesBefore = context.clearRect.mock.calls.length;
    window.dispatchEvent(new Event('resize'));
    expect(context.clearRect.mock.calls.length).toBe(framesBefore);
  });
});
