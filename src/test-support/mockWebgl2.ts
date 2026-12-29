import { vi } from 'vitest';

export interface MockGlOptions {
  shaderOk?: boolean;
  programOk?: boolean;
  shaderLog?: string | null;
  programLog?: string | null;
}

export const createMockGl = (options: MockGlOptions = {}) => {
  const { shaderOk = true, programOk = true, shaderLog = 'bad shader', programLog = 'bad program' } = options;
  const constants = {
    VERTEX_SHADER: 1, FRAGMENT_SHADER: 2, COMPILE_STATUS: 3, LINK_STATUS: 4,
    TEXTURE_2D: 5, TEXTURE0: 100, TEXTURE_MIN_FILTER: 6, TEXTURE_MAG_FILTER: 7,
    TEXTURE_WRAP_S: 8, TEXTURE_WRAP_T: 9, NEAREST: 10, LINEAR: 11, CLAMP_TO_EDGE: 12,
    RGBA32F: 13, RGBA: 14, FLOAT: 15, RGBA8: 16, UNSIGNED_BYTE: 17,
    FRAMEBUFFER: 18, COLOR_ATTACHMENT0: 19, TRIANGLES: 20, BLEND: 21, DEPTH_TEST: 22,
  };
  return {
    ...constants,
    createShader: vi.fn((): object | null => ({})),
    shaderSource: vi.fn(),
    compileShader: vi.fn(),
    getShaderParameter: vi.fn(() => shaderOk),
    getShaderInfoLog: vi.fn(() => shaderLog),
    createProgram: vi.fn(() => ({})),
    attachShader: vi.fn(),
    linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => programOk),
    getProgramInfoLog: vi.fn(() => programLog),
    createVertexArray: vi.fn(() => ({})),
    bindVertexArray: vi.fn(),
    createTexture: vi.fn(() => ({})),
    activeTexture: vi.fn(),
    bindTexture: vi.fn(),
    texParameteri: vi.fn(),
    texImage2D: vi.fn(),
    createFramebuffer: vi.fn(() => ({})),
    bindFramebuffer: vi.fn(),
    framebufferTexture2D: vi.fn(),
    useProgram: vi.fn(),
    getUniformLocation: vi.fn(() => ({})),
    uniform1i: vi.fn(),
    uniform1f: vi.fn(),
    uniform1fv: vi.fn(),
    uniform3fv: vi.fn(),
    uniform4fv: vi.fn(),
    uniform2f: vi.fn(),
    viewport: vi.fn(),
    disable: vi.fn(),
    drawArrays: vi.fn(),
    deleteProgram: vi.fn(),
    deleteTexture: vi.fn(),
    deleteFramebuffer: vi.fn(),
    deleteVertexArray: vi.fn(),
    getExtension: vi.fn(() => ({ loseContext: vi.fn() })),
  };
};

export type MockGl = ReturnType<typeof createMockGl>;

export const asWebGl2 = (mock: MockGl): WebGL2RenderingContext => mock as unknown as WebGL2RenderingContext;
