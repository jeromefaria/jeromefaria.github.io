import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

import type { MockGl } from '@/test-support/mockWebgl2';
import { createMockGl } from '@/test-support/mockWebgl2';

import CosmosVisualiser from './CosmosVisualiser.vue';

const originalGetContext = HTMLCanvasElement.prototype.getContext;
const originalRequestFrame = globalThis.requestAnimationFrame;

const settle = async (): Promise<void> => {
  for (let round = 0; round < 5; round += 1) {
    await flushPromises();
    await new Promise(resolve => setTimeout(resolve));
  }
};

describe('CosmosVisualiser', () => {
  let gl: MockGl;

  beforeAll(async () => {
    await import('@/data/cosmos/tones.json');
  });

  beforeEach(() => {
    gl = createMockGl();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => gl) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    globalThis.requestAnimationFrame = window.requestAnimationFrame = (() => 0) as unknown as typeof requestAnimationFrame;
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    globalThis.requestAnimationFrame = window.requestAnimationFrame = originalRequestFrame;
  });

  it('renders a decorative canvas and drives the visualiser when supported', async () => {
    const wrapper = mount(CosmosVisualiser, { props: { seed: 7 } });
    await settle();
    const canvas = wrapper.find('canvas');
    expect(canvas.exists()).toBe(true);
    expect(canvas.attributes('aria-hidden')).toBe('true');
    expect(gl.createProgram).toHaveBeenCalled();
  });

  it('renders the fallback slot when WebGL2 is unavailable', async () => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    const wrapper = mount(CosmosVisualiser, {
      slots: { fallback: () => h('p', { class: 'poster' }, 'Cosmos') },
    });
    await settle();
    expect(wrapper.find('.poster').exists()).toBe(true);
  });
});
