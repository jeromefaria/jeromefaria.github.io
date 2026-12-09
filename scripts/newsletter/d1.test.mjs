import { describe, expect, it, vi } from 'vitest';

vi.mock('../lib/data-loader.mjs', () => ({ root: '/fake-root' }));

const { d1ErrorText } = await import('./d1.mjs');

describe('d1ErrorText', () => {
  it('surfaces wrangler’s real error from the --json payload on stdout', () => {
    const error = {
      stdout: '\n{\n  "error": {\n    "text": "set a CLOUDFLARE_API_TOKEN environment variable for wrangler to work"\n  }\n}\n',
      stderr: '▲ [WARNING] "unsafe" fields are experimental and may change or break at any time.',
      message: 'Command failed with exit code 1',
    };

    expect(d1ErrorText(error)).toBe('set a CLOUDFLARE_API_TOKEN environment variable for wrangler to work');
  });

  it('falls back to stderr when stdout is not an error payload', () => {
    const error = { stdout: 'not json at all', stderr: '  connection refused  ', message: 'Command failed' };

    expect(d1ErrorText(error)).toBe('connection refused');
  });

  it('ignores a successful --json result and uses stderr instead', () => {
    const error = { stdout: '[{"results":[{"n":3}],"success":true}]', stderr: 'later warning', message: 'x' };

    expect(d1ErrorText(error)).toBe('later warning');
  });

  it('falls back to the error message when there is no stdout or stderr', () => {
    expect(d1ErrorText({ message: 'spawn npx ENOENT' })).toBe('spawn npx ENOENT');
  });
});
