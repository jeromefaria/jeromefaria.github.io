import { expect, test } from '@playwright/test';

import { gotoHydrated } from './helpers';

// eslint-disable-next-line local/no-comments -- non-obvious engine/infra constraint
// Firefox can't decode the AAC/m4a sources and autoplay needs a gesture, so the media element is stubbed.
const stubMediaElement = (): void => {
  const proto = HTMLMediaElement.prototype;
  let source = '';
  let time = 0;

  Object.defineProperty(proto, 'src', {
    configurable: true,
    get: () => source,
    set: value => { source = String(value); },
  });
  Object.defineProperty(proto, 'duration', { configurable: true, get: () => 1848 });
  Object.defineProperty(proto, 'currentTime', {
    configurable: true,
    get: () => time,
    set(this: HTMLMediaElement, value: number) {
      time = value;
      this.dispatchEvent(new Event('timeupdate'));
    },
  });
  Object.defineProperty(proto, 'readyState', { configurable: true, get: () => 2 });

  // eslint-disable-next-line local/no-comments -- inline body keeps the stub non-empty for no-empty-function
  proto.load = function load(): void { /* no-op */ };
  proto.play = function play(this: HTMLMediaElement): Promise<void> {
    this.dispatchEvent(new Event('playing'));
    return Promise.resolve();
  };
  proto.pause = function pause(this: HTMLMediaElement): void {
    this.dispatchEvent(new Event('pause'));
  };
};

test.describe('Cosmos visualiser', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(stubMediaElement);
  });

  test('renders the route with an accessible title and no uncaught errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await gotoHydrated(page, '/cosmos');

    await expect(page.locator('.cosmos')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Cosmos' })).toBeAttached();

    expect(errors, `Uncaught errors: ${errors.join(' | ')}`).toEqual([]);
  });

  test('the launcher toggles playback of the Cosmos track', async ({ page }) => {
    await gotoHydrated(page, '/cosmos');

    const launcher = page.locator('.cosmos__playback');
    await expect(launcher).toBeVisible();

    const initialLabel = await launcher.getAttribute('aria-label');

    await launcher.click();

    await expect(launcher).not.toHaveAttribute('aria-label', initialLabel ?? '');
  });
});
