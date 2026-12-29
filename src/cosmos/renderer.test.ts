import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MockGl } from '@/test-support/mockWebgl2';
import { asWebGl2 as asGl, createMockGl } from '@/test-support/mockWebgl2';

import { createCosmosRenderer } from './renderer';
import type { FrameFieldUniforms, SeedUniforms } from './uniforms';

const seedUniforms: SeedUniforms = { toneStatic: new Float32Array(38 * 4), warpBands: new Float32Array(24) };
const frameUniforms: FrameFieldUniforms = { toneFrame: new Float32Array(38 * 4), fieldSigma: 2 };

describe('createCosmosRenderer', () => {
  let mock: MockGl;

  beforeEach(() => {
    mock = createMockGl();
  });

  it('links the four pipeline programs and allocates its targets on construction', () => {
    createCosmosRenderer(asGl(mock));
    expect(mock.createProgram).toHaveBeenCalledTimes(4);
    expect(mock.createVertexArray).toHaveBeenCalledTimes(1);
    expect(mock.createTexture).toHaveBeenCalledTimes(5);
    expect(mock.createFramebuffer).toHaveBeenCalledTimes(3);
  });

  it('throws a descriptive error when the context cannot allocate a GL resource', () => {
    mock.createShader.mockReturnValueOnce(null);
    expect(() => createCosmosRenderer(asGl(mock))).toThrow('WebGL: failed to allocate shader');
  });

  it('uploads the seed field constants and warp bands', () => {
    const renderer = createCosmosRenderer(asGl(mock));
    mock.texImage2D.mockClear();
    renderer.uploadSeed(seedUniforms);
    expect(mock.texImage2D).toHaveBeenCalledWith(
      mock.TEXTURE_2D, 0, mock.RGBA32F, 38, 1, 0, mock.RGBA, mock.FLOAT, seedUniforms.toneStatic,
    );
    expect(mock.uniform4fv).toHaveBeenCalledWith(expect.anything(), seedUniforms.warpBands);
  });

  it('renders the field, both blur passes, and the upscale each frame', () => {
    const renderer = createCosmosRenderer(asGl(mock));
    mock.drawArrays.mockClear();
    renderer.renderFrame(frameUniforms, 1280, 720, false);
    expect(mock.drawArrays).toHaveBeenCalledTimes(4);
    expect(mock.bindFramebuffer).toHaveBeenLastCalledWith(mock.FRAMEBUFFER, null);
  });

  it('toggles dithering per frame', () => {
    const renderer = createCosmosRenderer(asGl(mock));
    renderer.renderFrame(frameUniforms, 1280, 720, true);
    const ditherOn = mock.uniform1f.mock.calls.filter(call => call[1] === 1);
    expect(ditherOn.length).toBeGreaterThan(0);
    renderer.renderFrame(frameUniforms, 640, 360, false);
    expect(mock.uniform1f.mock.calls.some(call => call[1] === 0)).toBe(true);
  });

  it('releases every GL resource on dispose', () => {
    const renderer = createCosmosRenderer(asGl(mock));
    renderer.dispose();
    expect(mock.deleteProgram).toHaveBeenCalledTimes(4);
    expect(mock.deleteTexture).toHaveBeenCalledTimes(5);
    expect(mock.deleteFramebuffer).toHaveBeenCalledTimes(3);
    expect(mock.deleteVertexArray).toHaveBeenCalledTimes(1);
  });

  it('releases the WebGL context on dispose', () => {
    const loseContext = vi.fn();
    const losable = createMockGl();
    losable.getExtension = vi.fn(() => ({ loseContext }));
    const renderer = createCosmosRenderer(asGl(losable));
    renderer.dispose();
    expect(losable.getExtension).toHaveBeenCalledWith('WEBGL_lose_context');
    expect(loseContext).toHaveBeenCalledTimes(1);
  });

  it('throws when a shader fails to compile', () => {
    expect(() => createCosmosRenderer(asGl(createMockGl({ shaderOk: false, shaderLog: null })))).toThrow();
  });

  it('throws when a program fails to link', () => {
    expect(() => createCosmosRenderer(asGl(createMockGl({ programOk: false })))).toThrow('bad program');
  });
});
