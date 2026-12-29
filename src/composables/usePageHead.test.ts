import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, reactive } from 'vue';

import { siteConfig } from '@/data/navigation';

import { usePageHead } from './usePageHead';

type CapturedHead = {
  htmlAttrs?: { lang: string };
  title?: string;
  meta?: MetaTag[];
  link?: Array<{ rel: string; hreflang?: string; href: string }>;
  script?: Array<{ type: string; innerHTML: string }>;
};

const headConfig: CapturedHead[] = [];

let lastHeadInput: CapturedHead | (() => CapturedHead) | undefined;

vi.mock('@unhead/vue', () => ({
  useHead: vi.fn((config: CapturedHead | (() => CapturedHead)) => {
    lastHeadInput = config;
    headConfig.push(typeof config === 'function' ? config() : config);
  }),
}));

const mockRoute = reactive<{ path: string; meta?: { locale?: string; englishOnly?: boolean } | undefined }>({ path: '/test' });

vi.mock('vue-router', () => ({
  useRoute: () => mockRoute,
}));

const flagState = vi.hoisted(() => ({ enabled: false }));

vi.mock('@/i18n/flag', () => ({
  get i18nEnabled() {
    return flagState.enabled;
  },
}));

function mountWithPageHead(options: Parameters<typeof usePageHead>[0]) {
  headConfig.length = 0;

  const TestComponent = defineComponent({
    setup() {
      usePageHead(options);
      return {};
    },
    template: '<div />',
  });

  mount(TestComponent);
  return headConfig[0] as CapturedHead;
}

type MetaTag = { name?: string; property?: string; content: string };

function getMeta(config: CapturedHead, key: string): MetaTag | undefined {
  return (config.meta as MetaTag[]).find(
    m => m.name === key || m.property === key,
  );
}

describe('usePageHead', () => {
  beforeEach(() => {
    headConfig.length = 0;
    mockRoute.path = '/test';
    mockRoute.meta = undefined;
    flagState.enabled = false;
  });

  describe('reactivity', () => {
    it('re-resolves the head from the live route when the locale changes', () => {
      mockRoute.path = '/works';
      mockRoute.meta = undefined;
      mountWithPageHead({ title: { en: 'Works', pt: 'Obras' }, description: { en: 'English', pt: 'Português' } });

      expect(typeof lastHeadInput).toBe('function');
      const resolve = lastHeadInput as () => CapturedHead;

      const enHead = resolve();
      expect((enHead.htmlAttrs as { lang: string }).lang).toBe('en');
      expect(enHead.title).toBe(`Works - ${siteConfig.title}`);

      mockRoute.meta = { locale: 'pt' };
      const ptHead = resolve();
      expect((ptHead.htmlAttrs as { lang: string }).lang).toBe('pt');
      expect(ptHead.title).toBe(`Obras - ${siteConfig.title}`);
    });
  });

  describe('title', () => {
    it('appends site title to page title', () => {
      const config = mountWithPageHead({ title: 'Works', description: 'desc' });
      expect(config.title).toBe(`Works - ${siteConfig.title}`);
    });

    it('does not duplicate site title if already included', () => {
      const config = mountWithPageHead({ title: siteConfig.title, description: 'desc' });
      expect(config.title).toBe(siteConfig.title);
      expect((config.title as string).split(siteConfig.title).length - 1).toBe(1);
    });
  });

  describe('meta tags', () => {
    it('sets description meta', () => {
      const config = mountWithPageHead({ title: 'About', description: 'My description' });
      expect(getMeta(config, 'description')?.content).toBe('My description');
    });

    it('sets og:title', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'og:title')?.content).toBe(`About - ${siteConfig.title}`);
    });

    it('sets og:description', () => {
      const config = mountWithPageHead({ title: 'About', description: 'My description' });
      expect(getMeta(config, 'og:description')?.content).toBe('My description');
    });

    it('defaults og:type to website', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'og:type')?.content).toBe('website');
    });

    it('uses provided ogType', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc', ogType: 'article' });
      expect(getMeta(config, 'og:type')?.content).toBe('article');
    });

    it('sets og:url using route path and siteConfig.url', () => {
      mockRoute.path = '/works';
      const config = mountWithPageHead({ title: 'Works', description: 'desc' });
      expect(getMeta(config, 'og:url')?.content).toBe(`${siteConfig.url}/works`);
    });

    it('sets og:site_name', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'og:site_name')?.content).toBe(siteConfig.title);
    });

    it('sets twitter:card to summary_large_image', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'twitter:card')?.content).toBe('summary_large_image');
    });

    it('sets twitter:title and twitter:description', () => {
      const config = mountWithPageHead({ title: 'About', description: 'My description' });
      expect(getMeta(config, 'twitter:title')?.content).toBe(`About - ${siteConfig.title}`);
      expect(getMeta(config, 'twitter:description')?.content).toBe('My description');
    });
  });

  describe('canonical link', () => {
    it('sets canonical href using route path', () => {
      mockRoute.path = '/press';
      const config = mountWithPageHead({ title: 'Press', description: 'desc' });
      const links = config.link as Array<{ rel: string; href: string }>;
      const canonical = links.find(l => l.rel === 'canonical');
      expect(canonical?.href).toBe(`${siteConfig.url}/press`);
    });
  });

  describe('hreflang alternates', () => {
    type AltLink = { rel: string; hreflang?: string; href: string };

    const alternates = (config: CapturedHead): AltLink[] =>
      (config.link as AltLink[]).filter(link => link.rel === 'alternate');

    it('omits alternates when i18n is disabled', () => {
      const config = mountWithPageHead({ title: 'Works', description: 'desc' });
      expect(alternates(config)).toHaveLength(0);
    });

    it('emits en, pt and x-default alternates for an en route when i18n is enabled', () => {
      flagState.enabled = true;
      mockRoute.path = '/works';

      const config = mountWithPageHead({ title: 'Works', description: 'desc' });

      expect(alternates(config)).toEqual([
        { rel: 'alternate', hreflang: 'en', href: `${siteConfig.url}/works` },
        { rel: 'alternate', hreflang: 'pt', href: `${siteConfig.url}/pt/works` },
        { rel: 'alternate', hreflang: 'x-default', href: `${siteConfig.url}/works` },
      ]);
    });

    it('derives the same cluster from a pt route by stripping the prefix', () => {
      flagState.enabled = true;
      mockRoute.path = '/pt/works';

      const config = mountWithPageHead({ title: 'Works', description: 'desc' });

      expect(alternates(config)).toEqual([
        { rel: 'alternate', hreflang: 'en', href: `${siteConfig.url}/works` },
        { rel: 'alternate', hreflang: 'pt', href: `${siteConfig.url}/pt/works` },
        { rel: 'alternate', hreflang: 'x-default', href: `${siteConfig.url}/works` },
      ]);
    });

    it('omits alternates for noindex pages even when i18n is enabled', () => {
      flagState.enabled = true;

      const config = mountWithPageHead({ title: 'Press Kit', description: 'desc', noIndex: true });
      expect(alternates(config)).toHaveLength(0);
    });

    it('omits alternates for an englishOnly route so it never advertises a missing pt page', () => {
      flagState.enabled = true;
      mockRoute.path = '/writing';
      mockRoute.meta = { englishOnly: true };

      const config = mountWithPageHead({ title: 'Writing', description: 'desc' });
      expect(alternates(config)).toHaveLength(0);
    });
  });

  describe('og:locale', () => {
    const ogLocales = (config: CapturedHead): MetaTag[] =>
      (config.meta as MetaTag[]).filter(m => m.property === 'og:locale' || m.property === 'og:locale:alternate');

    it('sets og:locale to en_GB for the default en route', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'og:locale')?.content).toBe('en_GB');
    });

    it('omits og:locale:alternate when i18n is disabled', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(ogLocales(config).map(m => m.property)).toEqual(['og:locale']);
    });

    it('adds a pt_PT alternate for an en route when i18n is enabled', () => {
      flagState.enabled = true;
      const config = mountWithPageHead({ title: 'Works', description: 'desc' });
      expect(ogLocales(config)).toEqual([
        { property: 'og:locale', content: 'en_GB' },
        { property: 'og:locale:alternate', content: 'pt_PT' },
      ]);
    });

    it('sets og:locale to pt_PT with an en_GB alternate for a pt route', () => {
      flagState.enabled = true;
      mockRoute.meta = { locale: 'pt' };
      const config = mountWithPageHead({ title: 'Works', description: 'desc' });
      expect(ogLocales(config)).toEqual([
        { property: 'og:locale', content: 'pt_PT' },
        { property: 'og:locale:alternate', content: 'en_GB' },
      ]);
    });

    it('omits og:locale:alternate on a noindex page even when i18n is enabled', () => {
      flagState.enabled = true;
      const config = mountWithPageHead({ title: 'Press Kit', description: 'desc', noIndex: true });
      expect(ogLocales(config).map(m => m.property)).toEqual(['og:locale']);
    });

    it('omits og:locale:alternate on an englishOnly route even when i18n is enabled', () => {
      flagState.enabled = true;
      mockRoute.meta = { englishOnly: true };
      const config = mountWithPageHead({ title: 'Writing', description: 'desc' });
      expect(ogLocales(config).map(m => m.property)).toEqual(['og:locale']);
    });
  });

  describe('social image', () => {
    it('always includes og:image and twitter:image from the site config', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      const expectedImage = `${siteConfig.url}${siteConfig.image}`;
      expect(getMeta(config, 'og:image')?.content).toBe(expectedImage);
      expect(getMeta(config, 'twitter:image')?.content).toBe(expectedImage);
    });

    it('includes the default image dimensions when no override is given', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'og:image:width')?.content).toBe('2560');
      expect(getMeta(config, 'og:image:height')?.content).toBe('1703');
    });

    it('uses a per-page image override, dropping dimensions when none are given', () => {
      const config = mountWithPageHead({ title: 'CV', description: 'desc', image: '/og-cv.png' });
      const expectedImage = `${siteConfig.url}/og-cv.png`;
      expect(getMeta(config, 'og:image')?.content).toBe(expectedImage);
      expect(getMeta(config, 'twitter:image')?.content).toBe(expectedImage);
      expect(getMeta(config, 'og:image:width')).toBeUndefined();
      expect(getMeta(config, 'og:image:height')).toBeUndefined();
    });

    it('emits a per-page image override with its own dimensions and inferred type', () => {
      const config = mountWithPageHead({
        title: 'Essay',
        description: 'desc',
        image: '/og-writing-x.png',
        imageDimensions: { width: 2400, height: 1260 },
      });
      expect(getMeta(config, 'og:image:width')?.content).toBe('2400');
      expect(getMeta(config, 'og:image:height')?.content).toBe('1260');
      expect(getMeta(config, 'og:image:type')?.content).toBe('image/png');
    });
  });

  describe('noIndex option', () => {
    it('does not include robots meta by default', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(getMeta(config, 'robots')).toBeUndefined();
    });

    it('adds robots noindex when noIndex is true', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc', noIndex: true });
      expect(getMeta(config, 'robots')?.content).toBe('noindex');
    });
  });

  describe('schema option', () => {
    it('does not include script tag by default', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc' });
      expect(config.script).toBeUndefined();
    });

    it('adds JSON-LD script tag when schema is provided', () => {
      const schema = { '@context': 'https://schema.org', '@type': 'Person', name: 'Jerome Faria' };
      const config = mountWithPageHead({ title: 'About', description: 'desc', schema });
      const scripts = config.script as Array<{ type: string; innerHTML: string }>;
      expect(scripts).toHaveLength(1);
      expect(scripts[0]!.type).toBe('application/ld+json');
      expect(JSON.parse(scripts[0]!.innerHTML)).toEqual(schema);
    });

    it('emits one JSON-LD script per entry when schema is an array', () => {
      const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Jerome Faria' };
      const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Jerome Faria' };
      const config = mountWithPageHead({ title: 'Home', description: 'desc', schema: [website, person] });
      const scripts = config.script as Array<{ type: string; innerHTML: string }>;
      expect(scripts).toHaveLength(2);
      expect(scripts.every(script => script.type === 'application/ld+json')).toBe(true);
      expect(JSON.parse(scripts[0]!.innerHTML)).toEqual(website);
      expect(JSON.parse(scripts[1]!.innerHTML)).toEqual(person);
    });

    it('escapes angle brackets in every emitted script', () => {
      const schema = { '@context': 'https://schema.org', '@type': 'Person', name: '</script><x>' };
      const config = mountWithPageHead({ title: 'About', description: 'desc', schema: [schema] });
      const scripts = config.script as Array<{ type: string; innerHTML: string }>;
      expect(scripts[0]!.innerHTML).not.toContain('</script>');
      expect(scripts[0]!.innerHTML).toContain('\\u003c');
    });

    it('does not add script tag when schema is null', () => {
      const config = mountWithPageHead({ title: 'About', description: 'desc', schema: null });
      expect(config.script).toBeUndefined();
    });
  });
});
