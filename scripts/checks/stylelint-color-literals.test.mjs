import { describe, expect, it } from 'vitest';

import { findLiteral } from './stylelint-color-literals.mjs';

describe('findLiteral', () => {
  it('flags a hex literal', () => {
    expect(findLiteral('#0a0630')).toBe('#0a0630');
  });

  it('flags a bare color function with no variable', () => {
    expect(findLiteral('rgb(0 0 0 / 60%)')).toBe('rgb(0 0 0 / 60%)');
  });

  it('flags a hex literal nested inside a gradient', () => {
    expect(findLiteral('linear-gradient(to top, #fff, transparent)')).toBe('#fff');
  });

  it('flags a hex literal inside box-shadow', () => {
    expect(findLiteral('inset 0 0 0 1px #000')).toBe('#000');
  });

  it('accepts a scss variable', () => {
    expect(findLiteral('$overlay-scrim-strong')).toBeNull();
  });

  it('accepts a custom-property reference', () => {
    expect(findLiteral('transparent transparent transparent var(--text-overlay)')).toBeNull();
  });

  it('accepts a color function that references a variable', () => {
    expect(findLiteral('rgba($cosmos-void, 0.9)')).toBeNull();
  });

  it('accepts a gradient built from variables', () => {
    expect(findLiteral('linear-gradient(to top, rgba($cosmos-void, 0.9) 55%, rgba($cosmos-void, 0))')).toBeNull();
  });

  it('accepts a gradient built from custom properties and keywords', () => {
    expect(findLiteral('linear-gradient(to top, var(--color-bg), transparent)')).toBeNull();
  });

  it('accepts a bare keyword', () => {
    expect(findLiteral('transparent')).toBeNull();
  });
});
