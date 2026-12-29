import {
  BLUR_FRACTION,
  CONTRAST_GAIN,
  GEN_HEIGHT,
  GEN_WIDTH,
  PALETTE_HIGH,
  PALETTE_LOW,
  WARP_STRENGTH,
} from './field';
import { blurFragment, FIELD_FRAGMENT, UPSCALE_FRAGMENT, VERTEX_SHADER } from './shaders';
import type { FrameFieldUniforms, SeedUniforms } from './uniforms';
import { paletteStopColors, paletteStopPositions } from './uniforms';

const TONE_STATIC_UNIT = 0;
const TONE_FRAME_UNIT = 1;
const SOURCE_UNIT = 2;
// eslint-disable-next-line local/no-comments -- irreducible GL feedback-loop gotcha
// Allocate render targets on a dedicated unit so setup never clobbers the sampler units a pass reads from (0/1/2); binding a target on a read unit makes a pass sample its own output (feedback loop → silent INVALID_OPERATION, black frame).
const SETUP_UNIT = 7;

export interface CosmosRenderer {
  uploadSeed: (seed: SeedUniforms) => void;
  renderFrame: (frame: FrameFieldUniforms, outputWidth: number, outputHeight: number, dither: boolean) => void;
  dispose: () => void;
}

interface ColorTarget {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
}

export const createCosmosRenderer = (gl: WebGL2RenderingContext): CosmosRenderer => {
  const blurSigma = BLUR_FRACTION * GEN_WIDTH;
  const kernelSize = Math.round(blurSigma * 6 + 1) | 1;
  const blurRadius = (kernelSize - 1) / 2;

  const fail = (log: string | null, fallback: string): never => {
    throw new Error(log ?? fallback);
  };

  const orThrow = <T>(resource: T | null, what: string): T =>
    resource ?? fail(null, `WebGL: failed to allocate ${what}`);

  const compileShader = (type: number, source: string): WebGLShader => {
    const shader = orThrow(gl.createShader(type), 'shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) fail(gl.getShaderInfoLog(shader), 'shader compile failed');
    return shader;
  };

  const linkProgram = (fragmentSource: string): WebGLProgram => {
    const program = orThrow(gl.createProgram(), 'program');
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) fail(gl.getProgramInfoLog(program), 'program link failed');
    return program;
  };

  const createDataTexture = (unit: number): WebGLTexture => {
    const texture = orThrow(gl.createTexture(), 'texture');
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  };

  const uploadData = (unit: number, texture: WebGLTexture, data: Float32Array): void => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, data.length / 4, 1, 0, gl.RGBA, gl.FLOAT, data);
  };

  const createColorTarget = (linear: boolean): ColorTarget => {
    const texture = orThrow(gl.createTexture(), 'texture');
    gl.activeTexture(gl.TEXTURE0 + SETUP_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, GEN_WIDTH, GEN_HEIGHT, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const filter = linear ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const framebuffer = orThrow(gl.createFramebuffer(), 'framebuffer');
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, framebuffer };
  };

  const fieldProgram = linkProgram(FIELD_FRAGMENT);
  const horizontalBlurProgram = linkProgram(blurFragment(blurRadius, blurSigma, true));
  const verticalBlurProgram = linkProgram(blurFragment(blurRadius, blurSigma, false));
  const upscaleProgram = linkProgram(UPSCALE_FRAGMENT);

  const vertexArray = orThrow(gl.createVertexArray(), 'vertex array');
  const toneStaticTexture = createDataTexture(TONE_STATIC_UNIT);
  const toneFrameTexture = createDataTexture(TONE_FRAME_UNIT);
  const fieldTarget = createColorTarget(false);
  const horizontalTarget = createColorTarget(false);
  const verticalTarget = createColorTarget(true);

  gl.useProgram(fieldProgram);
  gl.uniform1i(gl.getUniformLocation(fieldProgram, 'uToneStatic'), TONE_STATIC_UNIT);
  gl.uniform1i(gl.getUniformLocation(fieldProgram, 'uToneFrame'), TONE_FRAME_UNIT);
  gl.uniform1fv(gl.getUniformLocation(fieldProgram, 'uPaletteStops'), paletteStopPositions());
  gl.uniform3fv(gl.getUniformLocation(fieldProgram, 'uPaletteColors'), paletteStopColors());
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uGenWidth'), GEN_WIDTH);
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uGenHeight'), GEN_HEIGHT);
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uContrastGain'), CONTRAST_GAIN);
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uPaletteLow'), PALETTE_LOW);
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uPaletteHigh'), PALETTE_HIGH);
  gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uWarpStrength'), WARP_STRENGTH);

  gl.useProgram(upscaleProgram);
  gl.uniform1f(gl.getUniformLocation(upscaleProgram, 'uSourceAspect'), GEN_WIDTH / GEN_HEIGHT);

  const runPass = (program: WebGLProgram, sourceTexture: WebGLTexture, target: ColorTarget, axisSize: number): void => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.useProgram(program);
    gl.activeTexture(gl.TEXTURE0 + SOURCE_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, sourceTexture);
    gl.uniform1i(gl.getUniformLocation(program, 'uSource'), SOURCE_UNIT);
    gl.uniform1i(gl.getUniformLocation(program, 'uAxisSize'), axisSize);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const uploadSeed = (seed: SeedUniforms): void => {
    uploadData(TONE_STATIC_UNIT, toneStaticTexture, seed.toneStatic);
    gl.useProgram(fieldProgram);
    gl.uniform4fv(gl.getUniformLocation(fieldProgram, 'uWarpBands'), seed.warpBands);
  };

  const renderFrame = (frame: FrameFieldUniforms, outputWidth: number, outputHeight: number, dither: boolean): void => {
    gl.bindVertexArray(vertexArray);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);

    uploadData(TONE_FRAME_UNIT, toneFrameTexture, frame.toneFrame);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fieldTarget.framebuffer);
    gl.viewport(0, 0, GEN_WIDTH, GEN_HEIGHT);
    gl.useProgram(fieldProgram);
    gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uFieldSigma'), frame.fieldSigma);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    runPass(horizontalBlurProgram, fieldTarget.texture, horizontalTarget, GEN_WIDTH);
    runPass(verticalBlurProgram, horizontalTarget.texture, verticalTarget, GEN_HEIGHT);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, outputWidth, outputHeight);
    gl.useProgram(upscaleProgram);
    gl.activeTexture(gl.TEXTURE0 + SOURCE_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, verticalTarget.texture);
    gl.uniform1i(gl.getUniformLocation(upscaleProgram, 'uSource'), SOURCE_UNIT);
    gl.uniform2f(gl.getUniformLocation(upscaleProgram, 'uOutputSize'), outputWidth, outputHeight);
    gl.uniform1f(gl.getUniformLocation(upscaleProgram, 'uDitherEnabled'), dither ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const dispose = (): void => {
    for (const program of [fieldProgram, horizontalBlurProgram, verticalBlurProgram, upscaleProgram]) {
      gl.deleteProgram(program);
    }
    for (const texture of [toneStaticTexture, toneFrameTexture]) gl.deleteTexture(texture);
    for (const target of [fieldTarget, horizontalTarget, verticalTarget]) {
      gl.deleteTexture(target.texture);
      gl.deleteFramebuffer(target.framebuffer);
    }
    gl.deleteVertexArray(vertexArray);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };

  return { uploadSeed, renderFrame, dispose };
};
