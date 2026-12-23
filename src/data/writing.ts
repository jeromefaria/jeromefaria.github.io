import type { Essay } from '@/types/writing';

export const essays: Essay[] = [
  {
    slug: 'cosmos',
    title: 'Cosmos',
    date: '2026-12-23',
    tagline: 'A virtual Dream House for La Monte Young',
    description: 'Turning an improvised set in La Monte Young\'s tunings into a field of light that is honestly the music — a Dream House you can step into in a browser.',
  },
  {
    slug: 'the-internet-forgets',
    title: 'The Internet Forgets',
    date: '2026-09-28',
    tagline: 'What survives is what someone keeps carrying',
    description: 'On deleting a following, and reassembling an archive the web had begun to forget.',
  },
  {
    slug: 'orchestration',
    title: 'Orchestration',
    date: '2026-09-07',
    tagline: 'The conducting is the part I keep',
    description: 'Music and software, the same instinct — using AI as a tool, never a replacement, and building a place I own outright.',
  },
  {
    slug: 'contraplacado',
    title: 'Contraplacado',
    date: '2026-04-30',
    tagline: 'Se Deus nos der vida e saúde',
    description: 'Dissolving a 2014 track to its atoms — a filmic reinterpretation in two languages, synthetic and orchestral, and a debt finally repaid.',
  },
  {
    slug: 'en-veille',
    title: 'En Veille',
    date: '2026-02-25',
    tagline: 'A vigil beneath the city, for Éliane Radigue',
    description: 'A single unedited improvisation recorded beneath Lisbon on a deliberately stripped-back rig — and the patient listening of Éliane Radigue.',
  },
  {
    slug: '2504',
    title: '2504',
    date: '2024-04-26',
    tagline: 'So that history is not forgotten',
    description: 'On the fiftieth anniversary of the Carnation Revolution — memory, place, and the duty of preserving Portugal\'s democracy.',
  },
  {
    slug: 'caligari-album',
    title: 'Music Written & Performed for The Cabinet of Dr. Caligari',
    date: '2023-07-07',
    tagline: 'Spirits surround us on every side',
    description: 'A live score for Robert Wiene\'s 1920 expressionist horror — a 2010 commission shelved, then resurrected for piano and live electronics, premiered at MUDAS in 2013.',
  },
];

export const essayBySlug = (slug: string): Essay | undefined =>
  essays.find(essay => essay.slug === slug);
