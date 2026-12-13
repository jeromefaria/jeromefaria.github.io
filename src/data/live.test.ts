import { describe, expect, it } from 'vitest';

import { localize } from '@/i18n/localized';

import { liveEvents, liveYears, sortedLiveData } from './live';

const events = liveEvents;

describe('liveData posters', () => {
  const POSTERS: Record<string, { src: string; alt: string; artist?: { name: string; url?: string } }[]> = {
    'cosmos-campolide-2026': [
      {
        src: '/images/live/cosmos-campolide-2026-poster-001.jpg',
        artist: { name: 'Colectivo Casa Amarela' },
        alt: 'Cosmos Campolide poster — 17 December 2026, 19:00: Marie Dior, Jerome Faria and Aires (DJ set), Lisbon',
      },
    ],
    'jejum-45': [
      {
        src: '/images/live/jejum-45-poster-001.jpg',
        artist: { name: 'Multa', url: 'https://multa0000.com/' },
        alt: 'Jejum #45 poster — Colectivo Casa Amarela at Fábrica da Criatividade, Castelo Branco, 19–20 September 2026, with Guilherme Rodrigues, Zé Maria Carreira, Gweynn, Jerome Faria, Living Room DJs, Peak Bleak and Soria',
      },
    ],
    'aragao-funchal': [
      {
        src: '/images/live/aragao-funchal-poster-001.jpg',
        artist: { name: 'Teatro Municipal Baltazar Dias' },
        alt: 'Aragão poster — Teatro Municipal Baltazar Dias, Funchal, 22–25 September 2021; text by Rui Zink, staged by Sara Gonçalves',
      },
      {
        src: '/images/live/aragao-funchal-poster-002.jpg',
        artist: { name: 'Teatro Municipal Baltazar Dias' },
        alt: 'Aragão programme spread — synopsis and technical credits, Teatro Municipal Baltazar Dias, Funchal, 2021',
      },
    ],
    'showcase-casa-amarela': [
      {
        src: '/images/live/showcase-casa-amarela-poster-001.jpg',
        artist: { name: 'Colectivo Casa Amarela' },
        alt: 'Showcase Casa Amarela poster — Cooperativa Mula, Barreiro, 14 June 2025 — NOx, Copo d\'Água, TiaAvô, Rebolation All-Stars DJ set',
      },
    ],
    'nariz-entupido': [
      {
        src: '/images/live/nariz-entupido-poster-001.jpg',
        alt: 'Poster for 30 anos SPH / 20 anos Thisco — SMUP, Parede, 22–23 October 2021; CAVERNANCIA + Jerome Faria',
        artist: { name: 'André Lemos', url: 'https://www.chilicomcarne.com/index.php/autores/gallery/18' },
      },
    ],
    'festival-multiplo-2026': [
      {
        src: '/images/live/festival-multiplo-2026-poster-001.jpg',
        artist: { name: 'Festival Múltiplo' },
        alt: 'Festival Múltiplo 2026 poster listing the full three-day lineup, Zaratan, Lisbon',
      },
      {
        src: '/images/live/festival-multiplo-2026-poster-002.jpg',
        artist: { name: 'Festival Múltiplo' },
        alt: 'Festival Múltiplo 2026 poster for 23 August at Zaratan, Lisbon — Jerome Faria, Formidolor, Joana de Sá, Double Double',
      },
    ],
    'eme-madeira-2008': [
      {
        src: '/images/live/eme-madeira-2008-poster-001.jpg',
        artist: { name: 'EME — Encontros de Música Experimental' },
        alt: 'EME 08 — Encontros de Música Experimental poster at Centro das Artes Casa das Mudas, Calheta — Hauschka (Germany), The Sight Below (USA), and NNY / Jerome Faria (Portugal), 4 October 2008',
      },
    ],
  };

  it('has a poster snapshot for exactly the poster-bearing events', () => {
    const withPosters = events.filter(event => event.posters?.length).map(event => event.id).sort();
    expect(withPosters).toEqual(Object.keys(POSTERS).sort());
  });

  it('matches the golden src and English alt for every poster', () => {
    for (const event of events) {
      if (event.posters?.length) {
        const normalized = event.posters.map(poster => ({
          src: poster.src,
          alt: localize(poster.alt, 'en'),
          ...(poster.artist && { artist: poster.artist }),
        }));
        expect(normalized, `id="${event.id}"`).toEqual(POSTERS[event.id]);
      }
    }
  });

  it('gives every poster a non-empty alt and a live-images source', () => {
    for (const event of events) {
      for (const poster of event.posters ?? []) {
        expect(localize(poster.alt, 'en').trim().length, `id="${event.id}"`).toBeGreaterThan(0);
        expect(poster.src).toMatch(/^\/images\/live\/.+\.jpg$/);
      }
    }
  });
});

describe('liveData year grouping (derived)', () => {
  const YEARS = ['2026', '2025', '2024', '2022', '2021', '2015', '2013', '2012', '2011', '2010', '2009', '2008', '2007', '2006', '2005'];
  const EVENTS_BY_YEAR: Record<string, string[]> = {
    '2005': ['madeiradig-2005'],
    '2006': ['madeiradig-2006', 'games-2006'],
    '2007': ['madeiradig-2007', 'stfu-porto'],
    '2008': ['eme-madeira-2008', 'eme-2008', 'storung-2008'],
    '2009': ['madeiradig-2009', 'eme-olhares-2009'],
    '2010': ['olhares-de-outono-2010'],
    '2011': ['madeiradig-2011', 'migractions-2011'],
    '2012': ['cine-qua-non'],
    '2013': ['cognitivopolis', 'caligari-live-3', 'caligari-live-2', 'caligari-live'],
    '2015': ['heineken-series', 'fica-na-cidade'],
    '2021': ['aragao-cartaxo', 'nariz-entupido', 'aragao-funchal', 'reviralho'],
    '2022': ['amess-teatro-baltazar-dias', 'amess-museu-franco', 'jejum-11'],
    '2024': ['cca-no-desterro-august', 'cca-no-desterro'],
    '2025': ['showcase-casa-amarela', 'fim-de-emissao-45'],
    '2026': ['cosmos-campolide-2026', 'jejum-45', 'festival-multiplo-2026'],
  };

  it('derives the same years, newest first', () => {
    expect(liveYears).toEqual(YEARS);
  });

  it('derives each year with the same events in the same order', () => {
    for (const year of liveYears) {
      expect(sortedLiveData[year]?.items.map(event => event.id), `year ${year}`).toEqual(EVENTS_BY_YEAR[year]);
      expect(sortedLiveData[year]?.title, `year ${year}`).toBe(year);
      expect(sortedLiveData[year]?.id, `year ${year}`).toBe(year);
    }
  });

  it('groups every flat event and drops none', () => {
    const grouped = liveYears.reduce((sum, year) => sum + (sortedLiveData[year]?.items.length ?? 0), 0);
    expect(grouped).toBe(liveEvents.length);
  });
});

describe('liveData ids', () => {
  it('gives every event a unique id', () => {
    const ids = liveEvents.map(event => event.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
