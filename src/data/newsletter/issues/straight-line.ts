import type { NewsletterIssue } from '../types.ts';

export const issue: NewsletterIssue = {
  id: 'straight-line',
  date: '2026-12-11',
  subject: 'Draw a Straight Line and Follow It',
  blocks: [
    {
      type: 'prose',
      markdown:
        'Hello again,\n\nThis is the first proper letter since I moved everything in-house — no platform in the middle now, just this. Before the year closes I wanted to look back at it.\n\n2026 was bracketed by two losses: **Éliane Radigue** in February, and **La Monte Young** more recently. They’re the two composers who taught me the most about patience — about letting a single sound simply last — and most of what I made this year was, one way or another, listening to them.',
    },
    {
      type: 'works',
      ref: 'en-veille',
      note: 'When Radigue died, I put this out for her — one unedited improvisation, recorded beneath Lisbon on a deliberately stripped-back rig, no laptop, no safety net. *Pour Éliane Radigue, 1932–2026.*',
    },
    {
      type: 'works',
      ref: 'contraplacado',
      note: 'The year’s other pole, out in May: where *En Veille* stripped everything back, this reached the other way — my first orchestral writing. A 2014 [Aires](https://aires.bandcamp.com/) track I was asked to reinterpret in 2019, set aside for years, and only now finished — taken apart and recomposed, synthetic in its first half, acoustic in its second.',
    },
    {
      type: 'prose',
      markdown: 'I wrote a fair bit this year, too — thinking on the page as much as in sound:',
    },
    {
      type: 'writing',
      ref: 'orchestration',
      note: 'On music and software turning out to be the same instinct — and on using new tools as tools, never as a replacement for the hand that reaches for them.',
    },
    {
      type: 'writing',
      ref: 'the-internet-forgets',
      note: 'On deleting a following and reassembling an archive the web had quietly begun to forget — which is, more or less, why this letter reaches you the way it does.',
    },
    {
      type: 'prose',
      markdown: 'And I played out —',
    },
    {
      type: 'live',
      ref: 'festival-multiplo-2026',
      note: 'A solo set for Festival Múltiplo at [Zaratan](https://zaratan.pt) — three days the gallery hands over to Lisbon’s more experimental edges.',
    },
    {
      type: 'live',
      ref: 'jejum-45',
      note: 'An overnight set for Jejum #45 in Castelo Branco, with [Colectivo Casa Amarela](https://casaamarela.bandcamp.com).',
    },
    {
      type: 'prose',
      markdown:
        'Away from my own records, I spent a good part of the year on the other side of the glass, mixing and mastering for other people. One of those records I had a hand in making, too: a collaborative album with four other artists, put together through an adapted exquisite-corpse method, each of us working half-blind into what the last had left behind. It’s finished, and being carefully guided toward the right home. More when it’s ready to be heard.',
    },
    {
      type: 'prose',
      markdown:
        'The year’s last word, though, goes forward. On **17 December I’m playing at [Cosmos Campolide](https://ra.co/clubs/205873) in Lisbon**, alongside **[Marie Dior](https://ra.co/dj/mariedior)**, with **[Aires](https://aires.bandcamp.com/)** — whose track I reworked into *Contraplacado* — DJing before, between and after. The show marks the release of Marie Dior’s new album, *[The Darkness Under the Trees / Rung Past Unending Glimmer](https://casaamarela.bandcamp.com/album/the-darkness-under-the-trees-rung-past-unending-glimmer)*, which I mastered. My set will be dedicated to **La Monte Young**: layered sine tones in just intonation, built from *The Second Dream of the High-Tension Line Stepdown Transformer* and *The Well-Tuned Piano* — each tone drawn out and followed until they thicken into a field of beating tones.',
    },
    {
      type: 'live',
      ref: 'cosmos-campolide-2026',
      note: 'If you’re in Lisbon: doors at 19:00, I’m on at 21:00, Marie Dior at 22:00 — €5 at the door.',
    },
    {
      type: 'prose',
      markdown:
        'Radigue at one end of the year, Young at the other: I seem to have spent 2026 in the company of people who taught the rest of us how to wait inside a sound.\n\nThank you for being here, on the quiet list.\n\nJerome',
    },
  ],
};
