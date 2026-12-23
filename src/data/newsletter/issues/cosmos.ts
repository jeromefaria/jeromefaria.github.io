import type { NewsletterIssue } from '../types.ts';

export const issue: NewsletterIssue = {
  id: 'cosmos',
  date: '2026-12-23',
  subject: 'Cosmos — a record and a room',
  blocks: [
    {
      type: 'prose',
      markdown:
        'Hello again,\n\nIn my last letter I mentioned there’d be more once the set for La Monte Young was ready. It is — and it has arrived in two forms. **Cosmos** is out today: a single, continuous improvisation in Young’s just intonation, given to him. You can keep it, and you can step inside it.',
    },
    {
      type: 'works',
      ref: 'cosmos',
      note: 'The recording: the set as it happened, direct and room together — one unbroken half hour, the document of the evening.',
    },
    {
      type: 'prose',
      markdown:
        'And the part I’m most glad of. Online, the same performance doesn’t sit on a page you press play on. It becomes a **virtual Dream House** — after the room of sustained tone and coloured light that La Monte Young and Marian Zazeela have kept running in Lower Manhattan for more than thirty years. At [jeromefaria.com/cosmos](https://jeromefaria.com/cosmos) the recording is read back, instant by instant, into a slow field of light you step into rather than watch: always running, indifferent to whether anyone is there, and never twice the same.',
    },
    {
      type: 'image',
      src: '/images/cosmos-heatmap.png',
      alt: 'The recovered score: a heatmap of thirty-four sustained tones across the half-hour set, each tone’s brightness tracing its loudness over time.',
      caption:
        'The recovered score — 34 sustained tones across the half hour, by level, read from the recording. The cover above is the single densest instant of it, where all twelve tones sound at once.',
    },
    {
      type: 'prose',
      markdown:
        'And if you’d rather watch than visit, I filmed one unbroken pass through the field — thirty minutes in 4K, start to finish — on YouTube.',
    },
    {
      type: 'video',
      poster: '/images/cosmos-video.jpg',
      href: 'https://youtu.be/A2BIjI40hd8',
      embedUrl: 'https://www.youtube-nocookie.com/embed/A2BIjI40hd8',
      alt: 'Cosmos — a single continuous 4K pass through the generative field of light.',
      caption: 'One continuous pass through the field, fixed as a film: the half hour the record holds, this time seen as light.',
    },
    {
      type: 'prose',
      markdown: 'The record is the evening, fixed. The Dream House is the instrument, still going.',
    },
    {
      type: 'writing',
      ref: 'cosmos',
      note: 'I also wrote about how the sound becomes the light — and the one place, twenty-two seconds wide, where it could have quietly lied.',
    },
    {
      type: 'prose',
      markdown:
        'That’s the whole of it: a record to keep, and a room to return to. Step inside whenever you like — it’ll be running.\n\nJerome',
    },
  ],
};
