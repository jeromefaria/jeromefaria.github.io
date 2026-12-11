import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';

import type { Release } from '@/types';

import EngineeringCreditItem from './EngineeringCreditItem.vue';

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
});

const mountCredit = (release: Release) =>
  mount(EngineeringCreditItem, { props: { release }, global: { plugins: [router] } });

const thirdParty: Release = {
  id: 'master-open',
  title: 'Open',
  externalUrl: 'https://casaamarela.bandcamp.com/album/open',
  meta: { kind: 'engineering', roles: ['mastering'], artist: { name: 'Hugo Calcio' }, editions: [], released: '2021' },
};

const registryArtist: Release = {
  id: 'master-darkness-under-the-trees',
  title: 'The Darkness Under the Trees / Rung Past Unending Glimmer',
  externalUrl: 'https://casaamarela.bandcamp.com/album/the-darkness-under-the-trees-rung-past-unending-glimmer',
  meta: { kind: 'engineering', roles: ['mastering'], artist: { name: 'Marie Dior' }, editions: [], released: '2026' },
};

const ownRef: Release = {
  id: 'engineering-overlapse-xiii',
  worksRef: 'overlapse-xiii',
  title: 'Overlapse XIII',
  meta: { kind: 'engineering', roles: ['mixing', 'mastering'], editions: [{ label: { text: 'BRØQN' } }], released: '2025' },
};

describe('EngineeringCreditItem', () => {
  it('names the artist and links the title out for a third-party credit', () => {
    const wrapper = mountCredit(thirdParty);
    const title = wrapper.get('.release-title-link');

    expect(wrapper.get('strong').text()).toContain('Hugo Calcio');
    expect(title.text()).toContain('Open');
    expect(title.attributes('href')).toBe('https://casaamarela.bandcamp.com/album/open');
    expect(title.attributes('target')).toBe('_blank');
    expect(wrapper.get('.release-meta').text()).toContain('Mastering');
  });

  it('resolves the artist link from the people registry when no inline url is given', () => {
    const wrapper = mountCredit(registryArtist);
    const artistLink = wrapper.get('strong a');

    expect(artistLink.text()).toBe('Marie Dior');
    expect(artistLink.attributes('href')).toBe('https://ra.co/dj/mariedior');
    expect(artistLink.attributes('target')).toBe('_blank');
  });

  it('links back to the full entry with no artist for an own-release credit', () => {
    const wrapper = mountCredit(ownRef);
    const title = wrapper.get('.release-title-link');

    expect(wrapper.get('strong').text()).toBe('Overlapse XIII');
    expect(title.attributes('href')).toBe('/works/overlapse-xiii');
    expect(title.attributes('target')).toBeUndefined();
    expect(wrapper.get('.release-meta').text()).toContain('Mixing and Mastering');
  });

  it('locale-prefixes the own-release back-link on a pt route', async () => {
    const ptRouter = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' }, meta: { locale: 'pt' } }],
    });
    ptRouter.push('/pt/works');
    await ptRouter.isReady();

    const wrapper = mount(EngineeringCreditItem, { props: { release: ownRef }, global: { plugins: [ptRouter] } });

    expect(wrapper.get('.release-title-link').attributes('href')).toBe('/pt/works/overlapse-xiii');
  });
});
