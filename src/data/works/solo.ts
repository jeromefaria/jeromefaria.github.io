import type { WorksSection } from '@/types/works';

export const solo: WorksSection = {
  title: { en: 'Solo', pt: 'Solo' },
  id: 'solo',
  items: [
    {
      id: 'cosmos',
      title: 'Cosmos',
      coverImage: '/images/cosmos.jpg',
      visualiserPath: '/cosmos',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/cosmos',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN010' }],
        released: '2026-12-23',
      },
      tracklist: [
        { title: 'Cosmos' },
      ],
      credits: {
        style: 'by',
        clauses: [{ role: 'performed', of: 'Jerome Faria' }],
        note: { en: 'For La Monte Young, in his tunings from "The Second Dream of the High-Tension Line Stepdown Transformer" and "The Well-Tuned Piano"', pt: 'Para La Monte Young, nas suas afinações de "The Second Dream of the High-Tension Line Stepdown Transformer" e "The Well-Tuned Piano"' },
      },
      videos: [
        {
          url: 'https://www.youtube-nocookie.com/embed/A2BIjI40hd8',
          platform: 'youtube',
          title: { en: 'A Virtual Dream House', pt: 'Uma Dream House virtual' },
        },
      ],
    },
    {
      id: 'contraplacado',
      title: 'Contraplacado',
      bandcampId: '219697804',
      coverImage: '/images/contraplacado.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/contraplacado',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/contraplacado',
      discogsUrl: 'https://www.discogs.com/release/38701152-Jerome-Faria-Contraplacado',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN009' }],
        released: '2026-05-01',
      },
      tracklist: [
        { title: 'Contraplacado (Se Deus nos der vida e saúde)' },
      ],
      credits: {
        style: 'by',
        clauses: [
          { role: 'music', of: 'Jerome Faria', tail: { en: ', reinterpreting "Contraplacado" by [[Aires]]', pt: ', a reinterpretar "Contraplacado" de [[Aires]]' } },
          { role: 'photography', of: 'NASA, ESA, CSA, STScI' },
        ],
      },
    },
    {
      id: 'en-veille',
      title: 'En Veille',
      bandcampId: '310471498',
      coverImage: '/images/en-veille.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/en-veille',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/en-veille',
      discogsUrl: 'https://www.discogs.com/release/38701080-Jerome-Faria-En-Veille',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN008' }],
        released: '2026-02-25',
      },
      tracklist: [
        { title: 'En Veille' },
      ],
      credits: {
        style: 'by',
        clauses: [
          { role: 'music', of: 'Jerome Faria' },
          { role: 'photography', of: 'Else Siegel' },
        ],
        note: { en: 'Pour Éliane Radigue, 1932–2026', pt: 'Pour Éliane Radigue, 1932–2026' },
      },
    },
    {
      id: '2504',
      title: '2504',
      bandcampId: '1275977827',
      coverImage: '/images/2504.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/2504',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/april-25',
      discogsUrl: 'https://www.discogs.com/release/38701044-Jerome-Faria-2504',
      language: 'pt-PT',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN006' }],
        released: '2024-04-25',
      },
      tracklist: [
        { title: 'Prólogo: Estado Novo', start: 0 },
        { title: 'Fado: Estados Socialistas', start: 205.26 },
        { title: 'Fátima: Estados Ditos Comunistas', start: 571.75 },
        { title: 'Futebol: Estados Capitalistas', start: 930.555 },
        { title: 'Epílogo: Estado a Que Chegamos', start: 1273.58 },
      ],
      credits: {
        style: 'by',
        clauses: [{ role: 'music', of: 'Jerome Faria' }],
      },
    },
    {
      id: 'caligari-album',
      title: 'Music Written & Performed for The Cabinet of Dr. Caligari',
      bandcampId: '2395712384',
      coverImage: '/images/caligari.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/music-written-performed-for-the-cabinet-of-dr-caligari',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/music-written-performed-for-the-cabinet-of-dr-caligari',
      discogsUrl: 'https://www.discogs.com/release/27559509-Jerome-Faria-Music-Written-Performed-for-The-Cabinet-of-Dr-Caligari',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN005' }],
        released: '2023-07-07',
      },
      tracklist: [
        { title: 'Spirits Surround Us On Every Side' },
        { title: 'Awaken For A Moment From Your Dark Night' },
        { title: 'How Long Will I Live?' },
        { title: "It Couldn't Have Been Cesare..." },
        { title: 'We Who Are Of Noble Blood May Not Follow The Wishes Of Our Hearts' },
      ],
      credits: {
        style: 'by',
        clauses: [{ role: 'music', of: 'Jerome Faria' }],
        note: { en: 'Cover: a still from the film (Robert Wiene, 1920), in the public domain', pt: 'Capa: um fotograma do filme (Robert Wiene, 1920), de domínio público' },
      },
    },
    {
      id: 'overlapse',
      title: 'Overlapse',
      bandcampId: '1643026936',
      coverImage: '/images/overlapse.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/overlapse',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/overlapse',
      discogsUrl: 'https://www.discogs.com/master/2963038-Jerome-Faria-Overlapse',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN002' }, { label: 'enough-records', catalog: 'ENRMP296' }],
        released: '2012-04-19',
      },
      tracklist: [
        { title: 'Attack (Prelude)' },
        { title: 'Sustain I' },
        { title: 'Sustain II' },
        { title: 'Decay I' },
        { title: 'Decay II' },
        { title: 'Decay III' },
        { title: 'Release (Conclusion)' },
      ],
      credits: {
        style: 'by',
        clauses: [
          { role: 'musicAndArtwork', of: 'Jerome Faria' },
          { role: 'photography', of: 'Joana Marote' },
        ],
      },
      videos: [
        {
          url: 'https://player.vimeo.com/video/45214774',
          platform: 'vimeo',
          title: 'Jerome Faria - Sustain I / Sequence#4 July 2012',
          author: { name: 'Milena Skriabine', url: 'https://milenaskriabine.com' },
        },
      ],
    },
    {
      id: '1714',
      title: '17:14',
      bandcampId: '2845412685',
      coverImage: '/images/1714.jpg',
      bandcampUrl: 'https://jeromefaria.bandcamp.com/album/17-14',
      soundcloudUrl: 'https://soundcloud.com/jeromefaria/sets/seventeen-fourteen',
      discogsUrl: 'https://www.discogs.com/release/38701371-Jerome-Faria-1714',
      meta: {
        kind: 'music',
        mediums: ['Digital'],
        editions: [{ label: 'brqn', catalog: 'BRQN001' }],
        released: '2010-02-02',
      },
      tracklist: [
        { title: '8:58' },
        { title: '2:58' },
        { title: '5:18' },
      ],
      credits: {
        style: 'by',
        clauses: [{ role: 'musicAndArtwork', of: 'Jerome Faria' }],
      },
    },
  ],
};
