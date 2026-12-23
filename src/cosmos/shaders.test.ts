import { describe, expect, it } from 'vitest';

import { blurFragment, FIELD_FRAGMENT, UPSCALE_FRAGMENT, VERTEX_SHADER } from './shaders';

describe('static shader sources', () => {
  it('declare the WebGL2 GLSL version', () => {
    for (const source of [VERTEX_SHADER, FIELD_FRAGMENT, UPSCALE_FRAGMENT]) {
      expect(source.startsWith('#version 300 es')).toBe(true);
    }
  });

  it('wire the field pass to both tone data textures', () => {
    expect(FIELD_FRAGMENT).toContain('uToneStatic');
    expect(FIELD_FRAGMENT).toContain('uToneFrame');
  });
});

describe('blurFragment', () => {
  it('bakes the radius bound and sigma into the kernel', () => {
    const source = blurFragment(72, 24, true);
    expect(source).toContain('tap=-72; tap<=72');
    expect(source).toContain('24.000000');
    expect(source).toContain('reflect101');
  });

  it('samples along the requested axis', () => {
    expect(blurFragment(4, 2, true)).toContain('reflect101(texel.x+tap, uAxisSize), texel.y');
    expect(blurFragment(4, 2, false)).toContain('texel.x, reflect101(texel.y+tap, uAxisSize)');
  });
});
