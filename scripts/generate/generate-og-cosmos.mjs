import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { loadSrc, root } from '../lib/data-loader.mjs';
import { interFontFaces } from '../lib/pdf-fonts.mjs';
import { CARD_HEIGHT, CARD_WIDTH, renderCard, runAsMain } from '../lib/playwright-render.mjs';

const { cardColor: C, tracking: T, weight: W } = await loadSrc('design/tokens.ts');
const fontFaces = await interFontFaces(root);

const coverDataUri = `data:image/jpeg;base64,${readFileSync(join(root, 'public/images/cosmos.jpg')).toString('base64')}`;

export const cosmosCardHtml = () => `<!doctype html><html><head><meta charset="utf-8"><style>
  ${fontFaces}
  * { margin: 0; padding: 0; box-sizing: border-box; }
  .card { position: relative; width: ${CARD_WIDTH}px; height: ${CARD_HEIGHT}px; overflow: hidden; background: #0a0630; font-family: 'Inter', sans-serif; }
  .hero { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
  .scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgb(5 2 24 / 92%) 0%, rgb(5 2 24 / 62%) 34%, rgb(5 2 24 / 10%) 64%, rgb(5 2 24 / 0%) 100%); }
  .wordmark { position: absolute; top: 52px; left: 76px; font-size: 24px; font-weight: ${W.semibold}; letter-spacing: ${T.tight}; color: ${C.text}; text-shadow: 0 1px 12px rgb(0 0 0 / 60%); }
  .content { position: absolute; left: 0; right: 0; bottom: 0; padding: 60px 76px; color: ${C.text}; }
  .eyebrow { text-transform: uppercase; letter-spacing: ${T.display}; font-size: 20px; font-weight: ${W.semibold}; color: ${C.mutedOnImage}; }
  .title { font-size: 92px; font-weight: ${W.semibold}; letter-spacing: ${T.tighter}; line-height: 1; margin-top: 16px; }
  .meta { font-size: 34px; font-weight: ${W.medium}; color: ${C.secondaryOnImage}; margin-top: 20px; }
</style></head><body>
  <div class="card">
    <img class="hero" src="${coverDataUri}" alt="">
    <div class="scrim"></div>
    <p class="wordmark">jeromefaria.com</p>
    <div class="content">
      <p class="eyebrow">A Virtual Dream House</p>
      <h1 class="title">Cosmos</h1>
      <p class="meta">For La Monte Young</p>
    </div>
  </div>
</body></html>`;

export const render = async browser => {
  await renderCard(browser, {
    html: cosmosCardHtml(),
    path: join(root, 'public/og-cosmos.jpg'),
    type: 'jpeg',
    quality: 90,
  });

  console.log('Cosmos launcher social card → public/og-cosmos.jpg');
};

await runAsMain(import.meta, render);
