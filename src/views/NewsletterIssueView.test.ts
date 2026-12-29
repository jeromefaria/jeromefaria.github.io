import { createHead } from '@unhead/vue/client';
import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';

import type { NewsletterIssue } from '@/data/newsletter/types';

import NewsletterIssueView from './NewsletterIssueView.vue';

const FULL: NewsletterIssue = {
  id: 'full',
  date: '2026-05-12',
  subject: 'Full issue',
  blocks: [
    { type: 'prose', markdown: '# Hello\n\nSome **text**.' },
    { type: 'image', src: '/images/performance.jpg', alt: 'Linked photo', label: 'Look', caption: 'A caption', href: 'https://example.com' },
    { type: 'image', src: '/images/performance.jpg', alt: 'Plain photo' },
    { type: 'video', poster: '/images/performance.jpg', href: 'https://youtube.com/watch', embedUrl: 'https://www.youtube-nocookie.com/embed/abc', label: 'Watch', alt: 'Embeddable video', caption: 'watch it' },
    { type: 'video', poster: '/images/performance.jpg', href: 'https://youtube.com/watch', embedUrl: 'https://evil.example/x', alt: 'Blocked embed' },
    { type: 'video', poster: '/images/performance.jpg', href: 'https://youtube.com/watch', alt: 'No embed' },
    { type: 'works', ref: 'contraplacado', note: 'A works note' },
    { type: 'live', ref: 'jejum-45' },
    { type: 'writing', ref: 'orchestration' },
    { type: 'works', ref: 'does-not-exist' },
    { type: 'live', ref: 'does-not-exist' },
    { type: 'writing', ref: 'does-not-exist' },
    { type: 'quote', quote: 'A <em>fine</em> record.', source: 'The Wire', url: 'https://thewire.co.uk/x' },
    { type: 'quote', quote: 'No link here.', source: 'Anon' },
    { type: 'cta', label: 'Subscribe', href: '/newsletter' },
    { type: 'cta', label: 'Buy tickets', href: 'https://tickets.example/x' },
  ],
};

const ISSUES: Record<string, NewsletterIssue> = { full: FULL };

vi.mock('@/data/newsletter/issues', () => ({
  issueById: (id: string) => ISSUES[id],
}));

const stub = { template: '<div />' };

const mountAt = async (path: string) => {
  const head = createHead();
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/newsletter/:issue', component: NewsletterIssueView },
      { path: '/works/:releaseId', component: stub },
      { path: '/live/:eventId', component: stub },
      { path: '/writing/:slug', component: stub },
      { path: '/:pathMatch(.*)*', component: stub },
    ],
  });
  await router.push(path);
  await router.isReady();
  return mount(NewsletterIssueView, { global: { plugins: [router, head] } });
};

describe('NewsletterIssueView', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('renders the issue eyebrow and prose', async () => {
    const wrapper = await mountAt('/newsletter/full');

    expect(wrapper.get('.newsletter-issue__eyebrow').text()).toContain('Newsletter');
    expect(wrapper.get('.newsletter-issue__prose').html()).toContain('<h1>Hello</h1>');
  });

  it('renders image blocks with and without a link, plus captions', async () => {
    const wrapper = await mountAt('/newsletter/full');
    const figures = wrapper.findAll('.newsletter-issue__figure');

    expect(figures.length).toBe(5);
    expect(wrapper.find('.newsletter-issue__figure a[href="https://example.com"]').exists()).toBe(true);
    expect(wrapper.text()).toContain('A caption');
    expect(figures[0]!.find('.newsletter-issue__label').text()).toBe('Look');
  });

  it('resolves only existing refs into features (unresolved refs are dropped)', async () => {
    const wrapper = await mountAt('/newsletter/full');
    const features = wrapper.findAll('.newsletter-issue__feature');

    expect(features.length).toBe(3);
    const labels = features.map(feature => feature.get('.newsletter-issue__label').text());
    expect(labels).toEqual(['Works', 'Live', 'Writing']);
    expect(wrapper.text()).toContain('A works note');
    expect(wrapper.text()).toContain('BRQN009');
  });

  it('renders a photo credit under an image with credit data', async () => {
    const wrapper = await mountAt('/newsletter/full');
    const credit = wrapper.find('.newsletter-issue__credit');

    expect(credit.exists()).toBe(true);
    expect(credit.text()).toContain('Photo by NASA, ESA, CSA, STScI');
  });

  it('renders quote blocks with inline markup, linking the source only when a url is given', async () => {
    const wrapper = await mountAt('/newsletter/full');
    const quotes = wrapper.findAll('.newsletter-issue__quote');

    expect(quotes.length).toBe(2);
    expect(quotes[0]!.get('p').html()).toContain('A <em>fine</em> record.');
    expect(quotes[0]!.get('a[href="https://thewire.co.uk/x"]').text()).toContain('The Wire');
    expect(quotes[1]!.find('a').exists()).toBe(false);
    expect(quotes[1]!.get('strong').text()).toBe('Anon');
  });

  it('plays an embeddable video inline on click and links out for the rest', async () => {
    const wrapper = await mountAt('/newsletter/full');

    const play = wrapper.get('button.newsletter-issue__play');
    expect(wrapper.findAll('button.newsletter-issue__play')).toHaveLength(1);
    expect(wrapper.findAll('a.newsletter-issue__play[href="https://youtube.com/watch"]')).toHaveLength(2);

    await play.trigger('click');

    expect(wrapper.get('.newsletter-issue__embed iframe').attributes('src')).toBe('https://www.youtube-nocookie.com/embed/abc');
  });

  it('renders a cta block as an internal router link and an external anchor', async () => {
    const wrapper = await mountAt('/newsletter/full');
    const blocks = wrapper.findAll('.newsletter-issue__cta-block');

    expect(blocks.length).toBe(2);
    expect(wrapper.find('.newsletter-issue__cta-block a[href="/newsletter"]').exists()).toBe(true);

    const external = wrapper.get('.newsletter-issue__cta-block a[href="https://tickets.example/x"]');
    expect(external.attributes('target')).toBe('_blank');
    expect(external.text()).toBe('Buy tickets');
  });

  it('renders NotFound for an unknown issue id', async () => {
    const wrapper = await mountAt('/newsletter/missing');

    expect(wrapper.find('.newsletter-issue').exists()).toBe(false);
    expect(wrapper.html()).not.toContain('newsletter-issue__eyebrow');
  });
});
