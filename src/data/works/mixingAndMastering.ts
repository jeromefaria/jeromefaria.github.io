import type { WorksSection } from '@/types/works';

export const mixingAndMastering: WorksSection = {
  title: { en: 'Mixing & Mastering', pt: 'Mistura & Masterização' },
  id: 'mixing-and-mastering',
  items: [
    {
      id: 'master-open',
      title: 'Open',
      externalUrl: 'https://casaamarela.bandcamp.com/album/open',
      meta: {
        kind: 'engineering',
        roles: ['mastering'],
        artist: { name: 'Hugo Calcio' },
        editions: [{ label: 'colectivo-casa-amarela', catalog: 'CCA#016' }],
        released: '2021',
      },
    },
    {
      id: 'master-vessels',
      title: 'Vessels',
      externalUrl: 'https://archive.org/details/brqn-004-rui-p.-andrade-01-what-hath-god-wrought',
      meta: {
        kind: 'engineering',
        roles: ['mastering'],
        artist: { name: 'Rui P. Andrade', url: 'https://canadian-rifles.bandcamp.com/' },
        editions: [{ label: 'brqn', catalog: 'BRQN004' }],
        released: '2012',
      },
    },
    {
      id: 'master-darkness-under-the-trees',
      title: 'The Darkness Under the Trees / Rung Past Unending Glimmer',
      externalUrl: 'https://casaamarela.bandcamp.com/album/the-darkness-under-the-trees-rung-past-unending-glimmer',
      meta: {
        kind: 'engineering',
        roles: ['mastering'],
        artist: { name: 'Marie Dior' },
        editions: [{ label: 'colectivo-casa-amarela', catalog: 'CCA#049' }],
        released: '2026',
      },
    },
  ],
};
