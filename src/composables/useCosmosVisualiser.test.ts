import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, ref } from 'vue';

import type { MockGl } from '@/test-support/mockWebgl2';
import { createMockGl } from '@/test-support/mockWebgl2';

import type { CosmosVisualiserControls, CosmosVisualiserOptions } from './useCosmosVisualiser';
import { useCosmosVisualiser } from './useCosmosVisualiser';

let rafCallbacks: FrameRequestCallback[] = [];
let requestFrame: ReturnType<typeof vi.fn>;
let cancelFrame: ReturnType<typeof vi.fn>;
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

const setPixelRatio = (value: number | undefined): void => {
  Object.defineProperty(window, 'devicePixelRatio', { value, configurable: true });
};

const mountVisualiser = (options: CosmosVisualiserOptions = {}, renderCanvas = true) => {
  let controls!: CosmosVisualiserControls;
  const wrapper = mount(defineComponent({
    setup() {
      const canvasRef = ref<HTMLCanvasElement | null>(null);
      controls = useCosmosVisualiser(canvasRef, options);
      return () => (renderCanvas ? h('canvas', { ref: canvasRef }) : h('div'));
    },
  }));
  return { wrapper, getControls: () => controls };
};

describe('useCosmosVisualiser', () => {
  let gl: MockGl;

  beforeAll(async () => {
    await import('@/data/cosmos/tones.json');
  });

  beforeEach(() => {
    rafCallbacks = [];
    gl = createMockGl();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => gl) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    requestFrame = vi.fn((callback: FrameRequestCallback) => rafCallbacks.push(callback));
    cancelFrame = vi.fn();
    globalThis.requestAnimationFrame = window.requestAnimationFrame = requestFrame as unknown as typeof requestAnimationFrame;
    globalThis.cancelAnimationFrame = window.cancelAnimationFrame = cancelFrame as unknown as typeof cancelAnimationFrame;
    setReducedMotion(false);
    setVisibility('visible');
    setPixelRatio(undefined);
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    globalThis.requestAnimationFrame = window.requestAnimationFrame = originalRequestFrame;
    globalThis.cancelAnimationFrame = window.cancelAnimationFrame = originalCancelFrame;
  });

  it('builds the renderer and draws the first frame on mount', async () => {
    const { getControls } = mountVisualiser();
    await settle();
    expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith('webgl2');
    expect(gl.createProgram).toHaveBeenCalled();
    expect(gl.drawArrays).toHaveBeenCalled();
    expect(requestFrame).toHaveBeenCalled();
    expect(getControls().isSupported.value).toBe(true);
  });

  it('keeps animating frame after frame', async () => {
    mountVisualiser();
    await settle();
    const before = gl.drawArrays.mock.calls.length;
    advanceFrame();
    expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(before);
  });

  it('flags the visualiser unsupported when WebGL2 is unavailable', async () => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    const { getControls } = mountVisualiser();
    await settle();
    expect(getControls().isSupported.value).toBe(false);
    expect(gl.createProgram).not.toHaveBeenCalled();
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('renders a single static frame when reduced motion is preferred', async () => {
    setReducedMotion(true);
    mountVisualiser();
    await settle();
    expect(gl.drawArrays).toHaveBeenCalled();
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('redraws a static frame on resize when the loop is idle', async () => {
    setReducedMotion(true);
    mountVisualiser();
    await settle();
    const before = gl.drawArrays.mock.calls.length;
    window.dispatchEvent(new Event('resize'));
    expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(before);
  });

  it('skips the resize redraw while the animation loop is running', async () => {
    mountVisualiser();
    await settle();
    const before = gl.drawArrays.mock.calls.length;
    window.dispatchEvent(new Event('resize'));
    expect(gl.drawArrays.mock.calls.length).toBe(before);
  });

  it('pauses on hidden and resumes on visible', async () => {
    mountVisualiser();
    await settle();
    requestFrame.mockClear();
    setVisibility('hidden');
    expect(cancelFrame).toHaveBeenCalled();
    setVisibility('visible');
    expect(requestFrame).toHaveBeenCalled();
  });

  it('does not resume animation while reduced motion is preferred', async () => {
    setReducedMotion(true);
    mountVisualiser();
    await settle();
    requestFrame.mockClear();
    setVisibility('hidden');
    setVisibility('visible');
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('freezes on a static frame when reduced motion turns on mid-session', async () => {
    mountVisualiser();
    await settle();
    cancelFrame.mockClear();
    const before = gl.drawArrays.mock.calls.length;
    fireReducedMotionChange(true);
    expect(cancelFrame).toHaveBeenCalled();
    expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(before);
  });

  it('resumes animating when reduced motion turns off mid-session', async () => {
    setReducedMotion(true);
    mountVisualiser();
    await settle();
    requestFrame.mockClear();
    fireReducedMotionChange(false);
    expect(requestFrame).toHaveBeenCalled();
  });

  it('reads the drift clock from a supplied time source', async () => {
    const timeSource = vi.fn(() => 100);
    mountVisualiser({ timeSource });
    await settle();
    expect(timeSource).toHaveBeenCalled();
  });

  it('falls back to the wall clock when the time source returns null', async () => {
    const timeSource = vi.fn(() => null);
    const { getControls } = mountVisualiser({ timeSource });
    await settle();
    advanceFrame();
    expect(timeSource).toHaveBeenCalled();
    expect(getControls().isSupported.value).toBe(true);
  });

  it('sizes the canvas to the display and caps the pixel ratio', async () => {
    setPixelRatio(3);
    const { wrapper } = mountVisualiser({ maxPixelRatio: 2 });
    const canvas = wrapper.find('canvas').element;
    Object.defineProperty(canvas, 'clientWidth', { value: 800, configurable: true });
    Object.defineProperty(canvas, 'clientHeight', { value: 450, configurable: true });
    await settle();
    advanceFrame();
    expect(canvas.width).toBe(1600);
    expect(canvas.height).toBe(900);
    advanceFrame();
    expect(canvas.width).toBe(1600);
  });

  it('disposes the renderer and stops animating on unmount', async () => {
    const { wrapper } = mountVisualiser();
    await settle();
    wrapper.unmount();
    expect(cancelFrame).toHaveBeenCalled();
    expect(gl.deleteProgram).toHaveBeenCalled();
  });

  it('cleans up without a renderer when unsupported', async () => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    const { wrapper } = mountVisualiser();
    await settle();
    expect(() => wrapper.unmount()).not.toThrow();
    expect(gl.deleteProgram).not.toHaveBeenCalled();
  });

  it('no-ops when no canvas is mounted', async () => {
    mountVisualiser({}, false);
    await settle();
    expect(gl.createProgram).not.toHaveBeenCalled();
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('skips a frame scheduled before teardown', async () => {
    const { wrapper } = mountVisualiser();
    await settle();
    const pending = [...rafCallbacks];
    wrapper.unmount();
    const drawsBeforeStaleFrame = gl.drawArrays.mock.calls.length;
    for (const callback of pending) callback(performance.now());
    expect(gl.drawArrays.mock.calls.length).toBe(drawsBeforeStaleFrame);
  });
});
