# Changelog

All notable changes since the Vue 3 rewrite. Versioned by CalVer (`YYYY.0M.patch`).

## Unreleased


### Newsletter

- **styles:** Enforce colour tokens via local stylelint rule (A+ re-grade — Styling) ([#669](https://github.com/jeromefaria/jeromefaria.github.io/pull/669))
- **seo:** Newsletter issue JSON-LD + preview-artifact guard (A+ re-grade PR B) ([#667](https://github.com/jeromefaria/jeromefaria.github.io/pull/667))
- **a11y:** Cover /cosmos and newsletter in axe + e2e (A+ re-grade PR A) ([#666](https://github.com/jeromefaria/jeromefaria.github.io/pull/666))
- **newsletter:** Add the Cosmos release issue ([#664](https://github.com/jeromefaria/jeromefaria.github.io/pull/664))
- Release, visualiser, essay, and newsletter ([#662](https://github.com/jeromefaria/jeromefaria.github.io/pull/662))
- Publish the 2026 recap newsletter ([#646](https://github.com/jeromefaria/jeromefaria.github.io/pull/646))
- Newsletter block rendering — type-aware CTAs and per-run headers ([#643](https://github.com/jeromefaria/jeromefaria.github.io/pull/643))
- Surface wrangler's real D1 error, not the config warning ([#642](https://github.com/jeromefaria/jeromefaria.github.io/pull/642))
- **generate:** Cover the OG social-card builders ([#613](https://github.com/jeromefaria/jeromefaria.github.io/pull/613))
- Sync public docs with current code ([#597](https://github.com/jeromefaria/jeromefaria.github.io/pull/597))
- **visual:** Refresh privacy baseline for the newsletter disclosure sentence ([#596](https://github.com/jeromefaria/jeromefaria.github.io/pull/596))
- **privacy:** Disclose owner notification on confirm/unsubscribe ([#594](https://github.com/jeromefaria/jeromefaria.github.io/pull/594))

### Live

- **live:** Derive live-description goldens from source via snapshots ([#654](https://github.com/jeromefaria/jeromefaria.github.io/pull/654))

### Audio player

- **cosmos:** Loop the audio while the visualiser is open ([#665](https://github.com/jeromefaria/jeromefaria.github.io/pull/665))
- Correct the generator path in the audio manifest header ([#599](https://github.com/jeromefaria/jeromefaria.github.io/pull/599))

### Features

- **cosmos:** Add the SoundCloud link to the release ([#663](https://github.com/jeromefaria/jeromefaria.github.io/pull/663))
- **epk:** Add a biography & timeline dossier download ([#611](https://github.com/jeromefaria/jeromefaria.github.io/pull/611))

### Content

- **bio:** Fold Cosmos into the press and long bios (EN + PT) ([#670](https://github.com/jeromefaria/jeromefaria.github.io/pull/670))
- Add the Cosmos Campolide 2026 live entry ([#645](https://github.com/jeromefaria/jeromefaria.github.io/pull/645))
- Add Marie Dior mastering credit (via people registry) ([#644](https://github.com/jeromefaria/jeromefaria.github.io/pull/644))

### Fixes

- **cosmos:** Release the WebGL context on visualiser teardown ([#671](https://github.com/jeromefaria/jeromefaria.github.io/pull/671))
- **masthead:** Carry nav open-state in critical CSS so dev mobile menu opens ([#657](https://github.com/jeromefaria/jeromefaria.github.io/pull/657))
- Fix Fim de Emissão #45 presenter and Jejum #45 poster credit ([#651](https://github.com/jeromefaria/jeromefaria.github.io/pull/651))
- **seo:** Emit a full, clean description on every MusicEvent ([#595](https://github.com/jeromefaria/jeromefaria.github.io/pull/595))

### Refactors

- Narrow stored and parsed unions via type guards ([#682](https://github.com/jeromefaria/jeromefaria.github.io/pull/682))
- **cosmos:** Throw on failed WebGL allocation instead of casting ([#681](https://github.com/jeromefaria/jeromefaria.github.io/pull/681))
- **utils:** Share an isoYear helper across event date sites ([#674](https://github.com/jeromefaria/jeromefaria.github.io/pull/674))
- **generate:** Testable PDF builders + shared run-as-main guard ([#612](https://github.com/jeromefaria/jeromefaria.github.io/pull/612))

### Tests

- **types:** Type-check the test suite under the strict config ([#680](https://github.com/jeromefaria/jeromefaria.github.io/pull/680))
- **checks:** Cover the hreflang-parity and prerendered-route guards ([#616](https://github.com/jeromefaria/jeromefaria.github.io/pull/616))
- **checks:** Cover the custom-property and html-comment guards ([#615](https://github.com/jeromefaria/jeromefaria.github.io/pull/615))
- **checks:** Cover the people, registry-ref and token guards ([#614](https://github.com/jeromefaria/jeromefaria.github.io/pull/614))

### Build & CI

- **deps-dev:** Bump @fontsource/inter from 5.3.2 to 6.0.0 ([#678](https://github.com/jeromefaria/jeromefaria.github.io/pull/678))
- **deps:** Bump the npm-minor-patch group across 1 directory with 11 updates ([#677](https://github.com/jeromefaria/jeromefaria.github.io/pull/677))
- **deps-dev:** Bump the worker-minor-patch group across 1 directory with 2 updates ([#675](https://github.com/jeromefaria/jeromefaria.github.io/pull/675))
- **deps:** Bump codecov/codecov-action ([#676](https://github.com/jeromefaria/jeromefaria.github.io/pull/676))
- Enable Corepack so CI resolves the pinned npm ([#673](https://github.com/jeromefaria/jeromefaria.github.io/pull/673))
- **deps:** Bump the npm-minor-patch group across 1 directory with 14 updates ([#660](https://github.com/jeromefaria/jeromefaria.github.io/pull/660))
- **deps-dev:** Bump sass from 1.109.0 to 2.2.0 ([#661](https://github.com/jeromefaria/jeromefaria.github.io/pull/661))
- **deps-dev:** Bump the worker-minor-patch group ([#659](https://github.com/jeromefaria/jeromefaria.github.io/pull/659))
- **deps:** Bump the github-actions group with 3 updates ([#658](https://github.com/jeromefaria/jeromefaria.github.io/pull/658))
- **deps-dev:** Bump the worker-minor-patch group ([#656](https://github.com/jeromefaria/jeromefaria.github.io/pull/656))
- **deps:** Bump the npm-minor-patch group across 1 directory with 15 updates ([#655](https://github.com/jeromefaria/jeromefaria.github.io/pull/655))
- **deps-dev:** Bump the worker-minor-patch group across 1 directory with 2 updates ([#649](https://github.com/jeromefaria/jeromefaria.github.io/pull/649))
- **deps:** Bump the github-actions group with 2 updates ([#653](https://github.com/jeromefaria/jeromefaria.github.io/pull/653))
- **deps:** Bump the npm-minor-patch group with 14 updates ([#640](https://github.com/jeromefaria/jeromefaria.github.io/pull/640))
- **deps-dev:** Bump the worker-minor-patch group ([#639](https://github.com/jeromefaria/jeromefaria.github.io/pull/639))
- **deps:** Bump actions/setup-node ([#638](https://github.com/jeromefaria/jeromefaria.github.io/pull/638))
- **deps:** Override cross-spawn and terser to patched versions ([#637](https://github.com/jeromefaria/jeromefaria.github.io/pull/637))
- **deps-dev:** Bump stylelint-order from 8.1.3 to 9.0.0 ([#635](https://github.com/jeromefaria/jeromefaria.github.io/pull/635))
- **deps:** Bump the npm-minor-patch group with 14 updates ([#634](https://github.com/jeromefaria/jeromefaria.github.io/pull/634))
- **deps-dev:** Bump the worker-minor-patch group ([#633](https://github.com/jeromefaria/jeromefaria.github.io/pull/633))
- **deps:** Bump the github-actions group with 2 updates ([#632](https://github.com/jeromefaria/jeromefaria.github.io/pull/632))
- **deps:** Bump the npm-minor-patch group with 11 updates ([#631](https://github.com/jeromefaria/jeromefaria.github.io/pull/631))
- **deps-dev:** Bump the worker-minor-patch group ([#630](https://github.com/jeromefaria/jeromefaria.github.io/pull/630))
- **deps:** Bump the github-actions group with 2 updates ([#629](https://github.com/jeromefaria/jeromefaria.github.io/pull/629))
- **deps:** Adopt stylelint 18, moving the Node floor to 24 ([#628](https://github.com/jeromefaria/jeromefaria.github.io/pull/628))
- **deps-dev:** Bump fontkit from 2.0.4 to 3.0.0 ([#626](https://github.com/jeromefaria/jeromefaria.github.io/pull/626))
- **deps:** Bump the npm-minor-patch group with 13 updates ([#625](https://github.com/jeromefaria/jeromefaria.github.io/pull/625))
- **deps-dev:** Bump the worker-minor-patch group ([#624](https://github.com/jeromefaria/jeromefaria.github.io/pull/624))
- **deps:** Bump the npm-minor-patch group with 13 updates ([#622](https://github.com/jeromefaria/jeromefaria.github.io/pull/622))
- **deps-dev:** Bump the worker-minor-patch group ([#621](https://github.com/jeromefaria/jeromefaria.github.io/pull/621))
- **deps:** Bump the github-actions group with 2 updates ([#620](https://github.com/jeromefaria/jeromefaria.github.io/pull/620))
- **deps:** Bump qs ([#619](https://github.com/jeromefaria/jeromefaria.github.io/pull/619))
- **deps:** Bump the npm-minor-patch group across 1 directory with 9 updates ([#618](https://github.com/jeromefaria/jeromefaria.github.io/pull/618))
- **deps-dev:** Bump the worker-minor-patch group ([#617](https://github.com/jeromefaria/jeromefaria.github.io/pull/617))
- **deps:** Bump qs ([#610](https://github.com/jeromefaria/jeromefaria.github.io/pull/610))
- Cap the Playwright browser install with a step-level timeout ([#609](https://github.com/jeromefaria/jeromefaria.github.io/pull/609))
- **deps:** Bump undici ([#604](https://github.com/jeromefaria/jeromefaria.github.io/pull/604))
- **deps-dev:** Bump the worker-minor-patch group across 1 directory with 2 updates ([#600](https://github.com/jeromefaria/jeromefaria.github.io/pull/600))
- **deps:** Bump the github-actions group across 1 directory with 2 updates ([#602](https://github.com/jeromefaria/jeromefaria.github.io/pull/602))
- **deps:** Bump the npm-minor-patch group across 1 directory with 8 updates ([#606](https://github.com/jeromefaria/jeromefaria.github.io/pull/606))
- **deps:** Bump the npm-security group across 1 directory with 3 updates ([#605](https://github.com/jeromefaria/jeromefaria.github.io/pull/605))
- Pin workflow runners to ubuntu-24.04 ([#603](https://github.com/jeromefaria/jeromefaria.github.io/pull/603))

### Docs

- Record the composables-over-Pinia state decision in the README ([#607](https://github.com/jeromefaria/jeromefaria.github.io/pull/607))
- Use the apex domain consistently in SECURITY and CV links ([#598](https://github.com/jeromefaria/jeromefaria.github.io/pull/598))

### Chores

- **epk:** Add Cosmos to selected works, retire 17:14 ([#683](https://github.com/jeromefaria/jeromefaria.github.io/pull/683))
- **ts:** Raise lib/target floor to ES2022 ([#679](https://github.com/jeromefaria/jeromefaria.github.io/pull/679))
- **toolchain:** Pin node floor to 24 and declare npm package manager ([#672](https://github.com/jeromefaria/jeromefaria.github.io/pull/672))
- Enforcement ratchets — mobile LH + max-lines (A+ re-grade PR C) ([#668](https://github.com/jeromefaria/jeromefaria.github.io/pull/668))
- **dependabot:** Ignore vite-ssg major bumps ([#648](https://github.com/jeromefaria/jeromefaria.github.io/pull/648))

### Other

- Land vite-ssg 29 (unhead 3) via a head rework ([#652](https://github.com/jeromefaria/jeromefaria.github.io/pull/652))

## 2026.10.3 — Search Console & accessibility hardening — 2026-10-20


### Command palette

- **a11y:** Run axe against key interactive states ([#591](https://github.com/jeromefaria/jeromefaria.github.io/pull/591))

### Audio player

- **a11y:** Keep visible label text in switcher and player accessible names ([#588](https://github.com/jeromefaria/jeromefaria.github.io/pull/588))

### Fixes

- **seo:** Resolve Search Console structured-data issues ([#592](https://github.com/jeromefaria/jeromefaria.github.io/pull/592))

### Refactors

- **schema:** Tighten consistency surfaced by review ([#593](https://github.com/jeromefaria/jeromefaria.github.io/pull/593))

### Build & CI

- **deps:** Bump the github-actions group with 2 updates ([#590](https://github.com/jeromefaria/jeromefaria.github.io/pull/590))
- **deps-dev:** Bump happy-dom from 20.14.5 to 21.0.3 ([#589](https://github.com/jeromefaria/jeromefaria.github.io/pull/589))
- **deps-dev:** Bump the worker-minor-patch group ([#587](https://github.com/jeromefaria/jeromefaria.github.io/pull/587))
- Render downloads in a parallel job off the critical path ([#586](https://github.com/jeromefaria/jeromefaria.github.io/pull/586))

## 2026.10.2 — Release entity graph & extraction sweep — 2026-10-19


### Newsletter

- Refresh newsletter email + endpoint docs ([#580](https://github.com/jeromefaria/jeromefaria.github.io/pull/580))
- **worker:** Brand the subscription confirmation email ([#579](https://github.com/jeromefaria/jeromefaria.github.io/pull/579))
- **newsletter:** Send a plain-text alternative alongside the HTML ([#578](https://github.com/jeromefaria/jeromefaria.github.io/pull/578))

### Live

- **live:** Resolve event venues via registry key-refs ([#575](https://github.com/jeromefaria/jeromefaria.github.io/pull/575))

### Audio player

- **player:** Extract createMediaSession and add displayArtwork ([#572](https://github.com/jeromefaria/jeromefaria.github.io/pull/572))

### Features

- **seo:** Place compilation tracks in an isPartOf album node ([#585](https://github.com/jeromefaria/jeromefaria.github.io/pull/585))
- **seo:** Represent the NNY alias on the Person entity ([#584](https://github.com/jeromefaria/jeromefaria.github.io/pull/584))
- **seo:** Link CreativeWork releases to external identities ([#583](https://github.com/jeromefaria/jeromefaria.github.io/pull/583))
- **seo:** Enrich MusicAlbum structured data for releases ([#582](https://github.com/jeromefaria/jeromefaria.github.io/pull/582))
- **seo:** Structured data + image sitemap ([#581](https://github.com/jeromefaria/jeromefaria.github.io/pull/581))

### Refactors

- **data:** Rename the BRØQN org key to brqn ([#576](https://github.com/jeromefaria/jeromefaria.github.io/pull/576))
- **works:** Resolve edition labels via org key-refs ([#574](https://github.com/jeromefaria/jeromefaria.github.io/pull/574))
- **lightbox:** Model the open-lightbox payload as a LightboxRequest ([#573](https://github.com/jeromefaria/jeromefaria.github.io/pull/573))
- **views:** Extract ProseSectionsPage for colophon and privacy ([#571](https://github.com/jeromefaria/jeromefaria.github.io/pull/571))
- **views:** Extract useAccordionDetailPage for the detail pages ([#570](https://github.com/jeromefaria/jeromefaria.github.io/pull/570))
- **composables:** Extract a shared form-submit lifecycle helper ([#569](https://github.com/jeromefaria/jeromefaria.github.io/pull/569))
- **utils:** Extract foldDiacritics shared by the slug builders ([#568](https://github.com/jeromefaria/jeromefaria.github.io/pull/568))
- **scripts:** Extract shared walkFiles, distRoute, and lineOf helpers ([#567](https://github.com/jeromefaria/jeromefaria.github.io/pull/567))

### Docs

- Note the registry-ref guard in the README guard list ([#577](https://github.com/jeromefaria/jeromefaria.github.io/pull/577))

## 2026.10.1 — Shareable immersive player, iOS polish & pipeline hardening — 2026-10-16


### Newsletter

- Email the owner on newsletter confirm and unsubscribe ([#554](https://github.com/jeromefaria/jeromefaria.github.io/pull/554))
- **styles:** Align unsubscribe button padding with primary CTA ([#547](https://github.com/jeromefaria/jeromefaria.github.io/pull/547))
- **styles:** Add radius tokens and finish focus-ring adoption ([#546](https://github.com/jeromefaria/jeromefaria.github.io/pull/546))
- **readme:** Correct drift and surface the custom check-script regime + CodeQL ([#536](https://github.com/jeromefaria/jeromefaria.github.io/pull/536))
- **e2e:** Wait for hydration before driving the contact and newsletter forms ([#532](https://github.com/jeromefaria/jeromefaria.github.io/pull/532))
- **lint:** Verify detail routes prerender and englishOnly types get no pt mirror ([#531](https://github.com/jeromefaria/jeromefaria.github.io/pull/531))
- **lint:** Guard config-eval data modules against @-alias value imports ([#526](https://github.com/jeromefaria/jeromefaria.github.io/pull/526))
- **newsletter:** Make batch sends idempotent to prevent re-sends on retry ([#523](https://github.com/jeromefaria/jeromefaria.github.io/pull/523))

### Live

- **live:** Correct Migractions venue casing and the Olhares date ([#543](https://github.com/jeromefaria/jeromefaria.github.io/pull/543))
- **live:** Add Games 2006 (NNY, 2006) ([#541](https://github.com/jeromefaria/jeromefaria.github.io/pull/541))

### Audio player

- Mark lightbox touch listeners passive for parity with the player ([#559](https://github.com/jeromefaria/jeromefaria.github.io/pull/559))
- **styles:** Correct variant-scope bugs found in the styling audit ([#545](https://github.com/jeromefaria/jeromefaria.github.io/pull/545))
- **readme:** Document the immersive share permalink, cover it in e2e ([#539](https://github.com/jeromefaria/jeromefaria.github.io/pull/539))
- **player:** Mirror immersive state into the release URL ([#538](https://github.com/jeromefaria/jeromefaria.github.io/pull/538))
- **player:** Open a release in immersive mode via ?i=1 ([#537](https://github.com/jeromefaria/jeromefaria.github.io/pull/537))
- **player:** Dismiss the iOS Now Playing entry by removing the element on stop ([#535](https://github.com/jeromefaria/jeromefaria.github.io/pull/535))
- **player:** Clear Media Session position state on stop ([#534](https://github.com/jeromefaria/jeromefaria.github.io/pull/534))
- **player:** Report playback and position state to the Media Session ([#522](https://github.com/jeromefaria/jeromefaria.github.io/pull/522))

### Content

- Pluralise the EME article agreement in PT copy ([#553](https://github.com/jeromefaria/jeromefaria.github.io/pull/553))
- Correct bio commas and the ARAGÃO clause parallelism ([#552](https://github.com/jeromefaria/jeromefaria.github.io/pull/552))
- Tighten the short bio and name live improvisation ([#551](https://github.com/jeromefaria/jeromefaria.github.io/pull/551))
- Add a photo to the ARAGÃO (Cartaxo, 2021) live entry ([#550](https://github.com/jeromefaria/jeromefaria.github.io/pull/550))
- Rewrite the bios and keep the PT press kit one page ([#549](https://github.com/jeromefaria/jeromefaria.github.io/pull/549))

### Fixes

- **accordion:** Cancel the post-animation scroll timer on unmount ([#542](https://github.com/jeromefaria/jeromefaria.github.io/pull/542))
- **seo:** Stop englishOnly pages advertising a missing pt hreflang ([#529](https://github.com/jeromefaria/jeromefaria.github.io/pull/529))
- **archive:** Restore the oldsite header banner ([#521](https://github.com/jeromefaria/jeromefaria.github.io/pull/521))
- **archive:** Restore recovered Casa das Mudas photos and tidy thumbnail grids ([#520](https://github.com/jeromefaria/jeromefaria.github.io/pull/520))

### Performance

- Hoist normalization out of the fuzzy-rank loops ([#562](https://github.com/jeromefaria/jeromefaria.github.io/pull/562))
- Render all download assets in a single shared browser ([#560](https://github.com/jeromefaria/jeromefaria.github.io/pull/560))

### Refactors

- **styles:** Drop dead CSS and replace literals with tokens ([#544](https://github.com/jeromefaria/jeromefaria.github.io/pull/544))
- Unify live-event description typography across layouts ([#540](https://github.com/jeromefaria/jeromefaria.github.io/pull/540))

### Tests

- Auto-unmount components globally to stop post-teardown timer leaks ([#564](https://github.com/jeromefaria/jeromefaria.github.io/pull/564))
- Cover worksSchema, registry, keyboardTarget, and releaseDate ([#563](https://github.com/jeromefaria/jeromefaria.github.io/pull/563))
- **tokens:** Enforce WCAG AA text-contrast in the token guard ([#548](https://github.com/jeromefaria/jeromefaria.github.io/pull/548))
- Stop happy-dom fetching preload links so coverage runs don't flake ([#528](https://github.com/jeromefaria/jeromefaria.github.io/pull/528))

### Build & CI

- **deps-dev:** Bump exiftool-vendored from 38.3.0 to 39.0.1 ([#556](https://github.com/jeromefaria/jeromefaria.github.io/pull/556))
- **deps:** Bump the npm-minor-patch group across 1 directory with 15 updates ([#561](https://github.com/jeromefaria/jeromefaria.github.io/pull/561))
- **deps-dev:** Bump the worker-minor-patch group ([#555](https://github.com/jeromefaria/jeromefaria.github.io/pull/555))
- **deps:** Bump the github-actions group across 1 directory with 5 updates ([#557](https://github.com/jeromefaria/jeromefaria.github.io/pull/557))
- Parallelize build with checks and split lighthouse desktop/mobile ([#565](https://github.com/jeromefaria/jeromefaria.github.io/pull/565))
- **deps:** Bump the npm-minor-patch group across 1 directory with 14 updates ([#525](https://github.com/jeromefaria/jeromefaria.github.io/pull/525))
- **deps:** Bump the npm-security group across 1 directory with 3 updates ([#527](https://github.com/jeromefaria/jeromefaria.github.io/pull/527))
- **deps-dev:** Bump the worker-minor-patch group ([#524](https://github.com/jeromefaria/jeromefaria.github.io/pull/524))
- **deps-dev:** Bump source-map-js ([#530](https://github.com/jeromefaria/jeromefaria.github.io/pull/530))

### Docs

- Correct the release-kind union in the README (engineering, not mastering) ([#566](https://github.com/jeromefaria/jeromefaria.github.io/pull/566))

### Chores

- **data:** Add explicit extensions to config-eval imports and enforce it ([#533](https://github.com/jeromefaria/jeromefaria.github.io/pull/533))

## 2026.10.0 — Newsletter sending, the invite & hardening — 2026-10-04


### Newsletter

- **newsletter:** Cover the send pipeline and ratchet coverage floors ([#518](https://github.com/jeromefaria/jeromefaria.github.io/pull/518))
- **newsletter:** Send a standalone invite to an external recipient list ([#517](https://github.com/jeromefaria/jeromefaria.github.io/pull/517))
- **newsletter:** Support inline links in block notes ([#516](https://github.com/jeromefaria/jeromefaria.github.io/pull/516))
- **scripts:** Group scripts into lib/checks/generate/audio subdirs ([#513](https://github.com/jeromefaria/jeromefaria.github.io/pull/513))
- **newsletter:** Confirm/unsubscribe via site pages (POST-only worker) ([#511](https://github.com/jeromefaria/jeromefaria.github.io/pull/511))
- **privacy:** Accurate unsubscribe, send-log disclosure, intro scope ([#508](https://github.com/jeromefaria/jeromefaria.github.io/pull/508))
- **worker:** Harden newsletter abuse-resistance ([#509](https://github.com/jeromefaria/jeromefaria.github.io/pull/509))
- **newsletter:** Confirm only promotes pending signups and spends the token ([#505](https://github.com/jeromefaria/jeromefaria.github.io/pull/505))
- **newsletter:** Sanitize author block hrefs in both render paths ([#501](https://github.com/jeromefaria/jeromefaria.github.io/pull/501))
- **head:** Declare og:image dimensions for custom card images ([#499](https://github.com/jeromefaria/jeromefaria.github.io/pull/499))
- Extract shared storage, anchor, OG-card, and EPK-section helpers ([#498](https://github.com/jeromefaria/jeromefaria.github.io/pull/498))
- Describe the system on its own terms ([#496](https://github.com/jeromefaria/jeromefaria.github.io/pull/496))
- Elevate the newsletter, fix drift, tighten the run-book ([#495](https://github.com/jeromefaria/jeromefaria.github.io/pull/495))
- **newsletter:** Remove + export commands, --json output, shared d1 helper ([#490](https://github.com/jeromefaria/jeromefaria.github.io/pull/490))
- **newsletter:** Tighten add-tool email validation ([#489](https://github.com/jeromefaria/jeromefaria.github.io/pull/489))
- **newsletter:** List add + list commands in the quick reference ([#488](https://github.com/jeromefaria/jeromefaria.github.io/pull/488))
- **newsletter:** Add subscriber add + list CLI tools ([#487](https://github.com/jeromefaria/jeromefaria.github.io/pull/487))
- **writing:** Unify section label to "Writing" ([#486](https://github.com/jeromefaria/jeromefaria.github.io/pull/486))
- **newsletter:** Add local subscriber-count script ([#485](https://github.com/jeromefaria/jeromefaria.github.io/pull/485))
- **newsletter:** Content blocks + email rendering polish ([#482](https://github.com/jeromefaria/jeromefaria.github.io/pull/482))
- **newsletter:** Make bulk sending resumable and rate-limit safe ([#481](https://github.com/jeromefaria/jeromefaria.github.io/pull/481))

### Writing

- **writing:** Note the self-owned mailing list in Orchestration ([#507](https://github.com/jeromefaria/jeromefaria.github.io/pull/507))
- **writing:** Copy-edit "The Internet Forgets" ([#484](https://github.com/jeromefaria/jeromefaria.github.io/pull/484))
- **writing:** Publish "The Internet Forgets" ([#483](https://github.com/jeromefaria/jeromefaria.github.io/pull/483))

### Features

- Expose info@jeromefaria.com instead of the personal address ([#515](https://github.com/jeromefaria/jeromefaria.github.io/pull/515))

### Refactors

- Move EPK downloads to the top for consistency with /cv ([#514](https://github.com/jeromefaria/jeromefaria.github.io/pull/514))
- **overlays:** Extract useFocusScopeGuard for the capture/lock seam ([#500](https://github.com/jeromefaria/jeromefaria.github.io/pull/500))
- **utils:** Restore union exhaustiveness and reuse MetaLink ([#497](https://github.com/jeromefaria/jeromefaria.github.io/pull/497))

### Build & CI

- **changelog:** Group product lines and forbid TOML comments ([#519](https://github.com/jeromefaria/jeromefaria.github.io/pull/519))
- **deps:** Bump the npm-security group across 1 directory with 2 updates ([#504](https://github.com/jeromefaria/jeromefaria.github.io/pull/504))
- **deps:** Bump undici ([#503](https://github.com/jeromefaria/jeromefaria.github.io/pull/503))
- Enforce developer-only attribution (commits + PR bodies) ([#502](https://github.com/jeromefaria/jeromefaria.github.io/pull/502))
- **deps:** Bump the npm-minor-patch group across 1 directory with 15 updates ([#494](https://github.com/jeromefaria/jeromefaria.github.io/pull/494))
- **deps-dev:** Bump the worker-minor-patch group ([#492](https://github.com/jeromefaria/jeromefaria.github.io/pull/492))
- **deps:** Bump the github-actions group with 2 updates ([#493](https://github.com/jeromefaria/jeromefaria.github.io/pull/493))
- **deps-dev:** Bump ip-address ([#491](https://github.com/jeromefaria/jeromefaria.github.io/pull/491))

### Docs

- **worker:** Note confirm links are single-use and consent-sticky ([#506](https://github.com/jeromefaria/jeromefaria.github.io/pull/506))

### Chores

- **dev:** Simplify dev scripts for always-on i18n + iOS phone testing ([#512](https://github.com/jeromefaria/jeromefaria.github.io/pull/512))
- Strip photo serial EXIF and bump brace-expansion (audit batch C) ([#510](https://github.com/jeromefaria/jeromefaria.github.io/pull/510))

## 2026.09.4 — Newsletter, web archive & copyrights — 2026-09-29


### Newsletter

- **newsletter:** OG card, honest intro + transparency links ([#477](https://github.com/jeromefaria/jeromefaria.github.io/pull/477))
- **palette:** Derive navigate commands from router routes ([#476](https://github.com/jeromefaria/jeromefaria.github.io/pull/476))
- **copyright:** /copyright rights page + attribution cleanup ([#475](https://github.com/jeromefaria/jeromefaria.github.io/pull/475))
- **worker:** Sender display names (newsletter + contact) ([#474](https://github.com/jeromefaria/jeromefaria.github.io/pull/474))
- **newsletter:** Issue sending pipeline + /newsletter/:issue archive ([#473](https://github.com/jeromefaria/jeromefaria.github.io/pull/473))
- **newsletter:** Signup page, footer link, and shared form-card ([#472](https://github.com/jeromefaria/jeromefaria.github.io/pull/472))
- **worker:** Newsletter subscribe/confirm/unsubscribe backend ([#471](https://github.com/jeromefaria/jeromefaria.github.io/pull/471))
- **privacy:** Cover the newsletter's data processing ([#469](https://github.com/jeromefaria/jeromefaria.github.io/pull/469))
- **design:** Single token source of truth for the generators ([#470](https://github.com/jeromefaria/jeromefaria.github.io/pull/470))

### Live

- **live:** Add MigrActions 2011 + Festival Múltiplo 2026 videos ([#479](https://github.com/jeromefaria/jeromefaria.github.io/pull/479))
- **live:** Unlink the Living Room credit on Jejum #45 ([#460](https://github.com/jeromefaria/jeromefaria.github.io/pull/460))
- **live:** Add Sleeping Night context to Jejum #45 ([#459](https://github.com/jeromefaria/jeromefaria.github.io/pull/459))
- **live:** Derive presented-by credits from structured data ([#453](https://github.com/jeromefaria/jeromefaria.github.io/pull/453))
- **live:** Cover the ensemble alt branch; require full patch coverage ([#452](https://github.com/jeromefaria/jeromefaria.github.io/pull/452))
- **live:** Link event titles to their /live/:eventId permalink ([#426](https://github.com/jeromefaria/jeromefaria.github.io/pull/426))
- **live:** Generated per-event social cards for /live/:eventId ([#424](https://github.com/jeromefaria/jeromefaria.github.io/pull/424))
- **live:** Shareable /live/:eventId permalinks with per-event head + schema ([#423](https://github.com/jeromefaria/jeromefaria.github.io/pull/423))
- **live:** Model the event thumbnail hero as a single source object ([#421](https://github.com/jeromefaria/jeromefaria.github.io/pull/421))

### Command palette

- **palette:** Dismiss the backdrop on pointerdown, not the trailing ghost click ([#480](https://github.com/jeromefaria/jeromefaria.github.io/pull/480))
- **archive:** Publish the NNY 2004-2010 web archive at /archive ([#455](https://github.com/jeromefaria/jeromefaria.github.io/pull/455))
- **palette:** Time the double-tap with performance.now() for iOS resume ([#456](https://github.com/jeromefaria/jeromefaria.github.io/pull/456))
- **readme:** Reflect live permalinks, mobile palette, and the entity model ([#444](https://github.com/jeromefaria/jeromefaria.github.io/pull/444))
- **palette:** Centre the close button and make it touch-only ([#442](https://github.com/jeromefaria/jeromefaria.github.io/pull/442))
- **palette:** Open the palette on a header-whitespace double-tap (touch) ([#441](https://github.com/jeromefaria/jeromefaria.github.io/pull/441))
- **palette:** Group context, more-results hint, guiding empty state ([#440](https://github.com/jeromefaria/jeromefaria.github.io/pull/440))
- **palette:** Add a touch-reachable close button ([#439](https://github.com/jeromefaria/jeromefaria.github.io/pull/439))
- **palette:** Announce the true match count and no-results state ([#438](https://github.com/jeromefaria/jeromefaria.github.io/pull/438))
- **palette:** De-dupe releases and scope results by group ([#437](https://github.com/jeromefaria/jeromefaria.github.io/pull/437))
- **palette:** Stop Ctrl+K from closing instead of moving up ([#436](https://github.com/jeromefaria/jeromefaria.github.io/pull/436))
- **palette:** Index media type for search ([#435](https://github.com/jeromefaria/jeromefaria.github.io/pull/435))
- **live:** Add an event-type taxonomy, searchable in the palette ([#434](https://github.com/jeromefaria/jeromefaria.github.io/pull/434))
- **palette:** Trigger the Konami egg from an emoji sequence ([#433](https://github.com/jeromefaria/jeromefaria.github.io/pull/433))
- **palette:** Index live setup and format for search ([#432](https://github.com/jeromefaria/jeromefaria.github.io/pull/432))
- **venue:** Shared venueFormat module + fix palette PT localization ([#430](https://github.com/jeromefaria/jeromefaria.github.io/pull/430))

### Audio player

- **archive:** Strip dead-Flash tooling from the NNY web archive ([#457](https://github.com/jeromefaria/jeromefaria.github.io/pull/457))
- **player:** Clear the home-indicator inset on the mobile player bar ([#446](https://github.com/jeromefaria/jeromefaria.github.io/pull/446))
- **player, nav:** Recover playback after error; keep query on clearHash ([#445](https://github.com/jeromefaria/jeromefaria.github.io/pull/445))
- **player:** Extract shared helpers; delete dead playRelease; localize seek ([#428](https://github.com/jeromefaria/jeromefaria.github.io/pull/428))
- **scripts:** Shared playwright-render module + enforce eslint on scripts ([#427](https://github.com/jeromefaria/jeromefaria.github.io/pull/427))

### Fixes

- **lightbox:** Only embed video from allowlisted provider origins ([#450](https://github.com/jeromefaria/jeromefaria.github.io/pull/450))
- **router:** Show a soft 404 for unknown work and live permalinks ([#447](https://github.com/jeromefaria/jeromefaria.github.io/pull/447))

### Refactors

- **credits:** Reference photographers and collaborators by registry key ([#454](https://github.com/jeromefaria/jeromefaria.github.io/pull/454))
- **types:** Couple live imageAlt to its images ([#448](https://github.com/jeromefaria/jeromefaria.github.io/pull/448))
- **works:** Shared allReleases/releaseById accessors ([#431](https://github.com/jeromefaria/jeromefaria.github.io/pull/431))
- **views:** Extract renderMarkdown util + createBlogPostingSchema ([#429](https://github.com/jeromefaria/jeromefaria.github.io/pull/429))
- **ui:** Extract MaybeLink for the link-or-plain-text pattern ([#422](https://github.com/jeromefaria/jeromefaria.github.io/pull/422))

### Tests

- **visual:** Close VR coverage gaps (copyright, cv, writing, 404) ([#478](https://github.com/jeromefaria/jeromefaria.github.io/pull/478))

### Build & CI

- **deps-dev:** Bump the worker-minor-patch group ([#466](https://github.com/jeromefaria/jeromefaria.github.io/pull/466))
- **deps:** Bump the npm-minor-patch group with 11 updates ([#467](https://github.com/jeromefaria/jeromefaria.github.io/pull/467))
- **deps:** Bump the github-actions group with 3 updates ([#468](https://github.com/jeromefaria/jeromefaria.github.io/pull/468))
- **deps:** Bump the npm-minor-patch group across 1 directory with 9 updates ([#462](https://github.com/jeromefaria/jeromefaria.github.io/pull/462))
- **deps-dev:** Bump exiftool-vendored from 37.2.0 to 38.0.1 ([#463](https://github.com/jeromefaria/jeromefaria.github.io/pull/463))
- **deps:** Bump the github-actions group with 2 updates ([#464](https://github.com/jeromefaria/jeromefaria.github.io/pull/464))
- **deps:** Bump sharp ([#425](https://github.com/jeromefaria/jeromefaria.github.io/pull/425))

### Docs

- **readme:** Fix i18n build drift; retire redundant build:i18n script ([#449](https://github.com/jeromefaria/jeromefaria.github.io/pull/449))

### Chores

- **deps:** Stop Dependabot re-proposing the TS 7 major bump ([#465](https://github.com/jeromefaria/jeromefaria.github.io/pull/465))
- **archive:** Refresh the Flash disclaimer after removing the assets ([#458](https://github.com/jeromefaria/jeromefaria.github.io/pull/458))
- **styles:** Enforce recess property order via stylelint-order ([#443](https://github.com/jeromefaria/jeromefaria.github.io/pull/443))

### Other

- Derive live event alt text from entity data (PT gender-aware) ([#451](https://github.com/jeromefaria/jeromefaria.github.io/pull/451))

## 2026.09.3 — Entity registry, Live archive & press kit — 2026-09-10


### Live

- **live:** Curated media thumbnails on the Live archive ([#419](https://github.com/jeromefaria/jeromefaria.github.io/pull/419))
- **live:** Split the events array into era files ([#403](https://github.com/jeromefaria/jeromefaria.github.io/pull/403))

### Command palette

- **people:** Introduce a collaborator registry and route credit links through it ([#405](https://github.com/jeromefaria/jeromefaria.github.io/pull/405))

### Audio player

- **player:** Balance the immersive artwork's gap to the transport slider ([#417](https://github.com/jeromefaria/jeromefaria.github.io/pull/417))
- Extend a11y coverage to dynamic routes and gate e2e type-checking ([#402](https://github.com/jeromefaria/jeromefaria.github.io/pull/402))

### Features

- **epk:** Shared-stages roster + restructured press kit ([#418](https://github.com/jeromefaria/jeromefaria.github.io/pull/418))
- **seo:** Emit event collaborators as schema.org performers with sameAs ([#406](https://github.com/jeromefaria/jeromefaria.github.io/pull/406))

### Content

- Link 8 researched entities across the registry ([#414](https://github.com/jeromefaria/jeromefaria.github.io/pull/414))

### Refactors

- Share one name-lookup across the entity registries ([#415](https://github.com/jeromefaria/jeromefaria.github.io/pull/415))
- **registry:** Register recurring link-less entities by name ([#413](https://github.com/jeromefaria/jeromefaria.github.io/pull/413))
- **orgs:** Resolve org video authors through the registry ([#412](https://github.com/jeromefaria/jeromefaria.github.io/pull/412))
- **orgs:** Fold record labels into the org registry ([#411](https://github.com/jeromefaria/jeromefaria.github.io/pull/411))
- **venues:** Resolve recurring venue links through a registry ([#410](https://github.com/jeromefaria/jeromefaria.github.io/pull/410))
- **orgs:** Route Live promoter/org links through a registry ([#409](https://github.com/jeromefaria/jeromefaria.github.io/pull/409))
- **people:** Resolve photographer credits through the registry ([#408](https://github.com/jeromefaria/jeromefaria.github.io/pull/408))
- **people:** Resolve live collaborator links through the registry ([#407](https://github.com/jeromefaria/jeromefaria.github.io/pull/407))

### Build & CI

- **vue:** Enforce script-setup and guard ref reactivity loss ([#416](https://github.com/jeromefaria/jeromefaria.github.io/pull/416))
- **changelog:** Make the auto-regeneration push race-proof ([#404](https://github.com/jeromefaria/jeromefaria.github.io/pull/404))
- Add CodeQL scanning and a security policy ([#401](https://github.com/jeromefaria/jeromefaria.github.io/pull/401))
- Align worker TypeScript, single-source coverage thresholds, add verify + editorconfig ([#400](https://github.com/jeromefaria/jeromefaria.github.io/pull/400))

### Docs

- Correct stale coverage numbers and rewrite the content guide ([#399](https://github.com/jeromefaria/jeromefaria.github.io/pull/399))

### Chores

- **dev:** Expose the dev server on the LAN, with opt-in HTTPS for mobile ([#420](https://github.com/jeromefaria/jeromefaria.github.io/pull/420))

## 2026.09.2 — Writing, CV & immersive player — 2026-09-09


### Live

- **live:** Promoter credits and the Jejum #45 poster ([#387](https://github.com/jeromefaria/jeromefaria.github.io/pull/387))
- **live:** Restore missing collaborator links across the Live page ([#372](https://github.com/jeromefaria/jeromefaria.github.io/pull/372))
- **live:** Fix the Olhares 2010 date and enrich the early MADEIRADIG bills ([#369](https://github.com/jeromefaria/jeromefaria.github.io/pull/369))
- **live:** Add Nuno Martins photos to the Festival Múltiplo entry ([#356](https://github.com/jeromefaria/jeromefaria.github.io/pull/356))

### Command palette

- **readme:** Keyboard shortcuts — palette ':' + audio-player key table ([#396](https://github.com/jeromefaria/jeromefaria.github.io/pull/396))
- **player:** Chaptered playback, immersive artwork, keyboard control ([#388](https://github.com/jeromefaria/jeromefaria.github.io/pull/388))
- Dedupe the release-date readers and the player predicates ([#373](https://github.com/jeromefaria/jeromefaria.github.io/pull/373))
- Model release dates (derive the displayed year) ([#371](https://github.com/jeromefaria/jeromefaria.github.io/pull/371))
- **writing:** Publish the release essays for 2504, En Veille, and Contraplacado ([#370](https://github.com/jeromefaria/jeromefaria.github.io/pull/370))
- **writing:** Private draft workflow for the /writing section ([#368](https://github.com/jeromefaria/jeromefaria.github.io/pull/368))
- **a11y:** Only restore the focus ring for keyboard-opened overlays ([#364](https://github.com/jeromefaria/jeromefaria.github.io/pull/364))
- **palette:** Clamp paging, dedupe the focus trap, and highlight matches ([#358](https://github.com/jeromefaria/jeromefaria.github.io/pull/358))
- **writing:** Add a writing section with the Orchestration essay ([#357](https://github.com/jeromefaria/jeromefaria.github.io/pull/357))
- **palette:** Surface the CV in ⌘K as a command and a download ([#352](https://github.com/jeromefaria/jeromefaria.github.io/pull/352))
- Close remaining A+ gaps (a11y, SEO, testing, perf) ([#345](https://github.com/jeromefaria/jeromefaria.github.io/pull/345))
- **a11y:** Identify contact errors on submit + neutralize overlay background ([#342](https://github.com/jeromefaria/jeromefaria.github.io/pull/342))

### Audio player

- **player:** Konami code → random track in immersive mode ([#395](https://github.com/jeromefaria/jeromefaria.github.io/pull/395))
- **readme:** Cover the player's immersive view + keyboard control, and platform resilience ([#394](https://github.com/jeromefaria/jeromefaria.github.io/pull/394))
- **audio:** Make ALTAR and Depolarized playable in the built-in player ([#379](https://github.com/jeromefaria/jeromefaria.github.io/pull/379))
- **works,writing:** Cross-link releases and their essays ([#377](https://github.com/jeromefaria/jeromefaria.github.io/pull/377))
- **readme:** Close the gaps a clean-room reviewer setup surfaced ([#376](https://github.com/jeromefaria/jeromefaria.github.io/pull/376))
- **player:** Release the audio element on close so iOS drops the Now Playing card ([#367](https://github.com/jeromefaria/jeromefaria.github.io/pull/367))
- **player:** Release the Media Session when the player is closed ([#366](https://github.com/jeromefaria/jeromefaria.github.io/pull/366))
- **player:** Two-column expanded layout on desktop to remove the scrollbar ([#363](https://github.com/jeromefaria/jeromefaria.github.io/pull/363))
- **player:** Per-track artwork in the expanded now-playing view ([#362](https://github.com/jeromefaria/jeromefaria.github.io/pull/362))
- **player:** Fill the desktop now-playing view with hi-res art ([#361](https://github.com/jeromefaria/jeromefaria.github.io/pull/361))
- **audio:** Snap 2504 chapters to the beep/vocal onsets ([#355](https://github.com/jeromefaria/jeromefaria.github.io/pull/355))
- **audio:** Accurate 2504 duration and compressed-aligned chapter times ([#354](https://github.com/jeromefaria/jeromefaria.github.io/pull/354))

### Writing

- **writing:** Restore the in-body links lost on Patreon import ([#374](https://github.com/jeromefaria/jeromefaria.github.io/pull/374))
- **writing:** Let the Orchestration essay sit inside the site ([#360](https://github.com/jeromefaria/jeromefaria.github.io/pull/360))
- **writing:** Widen the writing section to the site's content width ([#359](https://github.com/jeromefaria/jeromefaria.github.io/pull/359))

### Features

- **app:** Page-lifecycle handling + iOS inert/theme recovery on resume ([#392](https://github.com/jeromefaria/jeromefaria.github.io/pull/392))
- **cv:** Give /cv its own social card so its link preview is distinct ([#351](https://github.com/jeromefaria/jeromefaria.github.io/pull/351))
- **cv:** /cv web view + auto-generated PDF from one markdown source ([#349](https://github.com/jeromefaria/jeromefaria.github.io/pull/349))
- **seo:** Describe each release page with its own structured data ([#343](https://github.com/jeromefaria/jeromefaria.github.io/pull/343))

### Content

- **press:** Add two NNY-era reviews recovered from the archive ([#375](https://github.com/jeromefaria/jeromefaria.github.io/pull/375))

### Fixes

- **app:** Recover the router view from a wedged page transition on resume ([#393](https://github.com/jeromefaria/jeromefaria.github.io/pull/393))
- **build:** Add the .ts extension to the releaseDate import ([#390](https://github.com/jeromefaria/jeromefaria.github.io/pull/390))
- **lightbox:** Dismiss on any outside click; soften the disabled-arrow cursor ([#378](https://github.com/jeromefaria/jeromefaria.github.io/pull/378))
- **i18n:** Hide the footer language switch on English-only routes ([#353](https://github.com/jeromefaria/jeromefaria.github.io/pull/353))
- **about:** List the Overlapse bio mention year-only, matching the other releases ([#347](https://github.com/jeromefaria/jeromefaria.github.io/pull/347))
- **components:** Give MediaLinks' optional downloadUrl an explicit default ([#340](https://github.com/jeromefaria/jeromefaria.github.io/pull/340))

### Performance

- Align the hero LCP preload, prioritize above-the-fold images ([#344](https://github.com/jeromefaria/jeromefaria.github.io/pull/344))

### Tests

- Close the worker + payload coverage loop to 100% branches ([#346](https://github.com/jeromefaria/jeromefaria.github.io/pull/346))
- Turn soft quality signals into hard gates ([#341](https://github.com/jeromefaria/jeromefaria.github.io/pull/341))

### Build & CI

- **changelog:** Authorize the auto-regeneration push with a scoped token ([#398](https://github.com/jeromefaria/jeromefaria.github.io/pull/398))
- **changelog:** Git-cliff generation, commit-convention enforcement, and auto-regeneration ([#397](https://github.com/jeromefaria/jeromefaria.github.io/pull/397))
- **deps:** Bump js-yaml in the npm-security group across 1 directory ([#391](https://github.com/jeromefaria/jeromefaria.github.io/pull/391))
- **deps:** Bump the npm-minor-patch group with 11 updates ([#383](https://github.com/jeromefaria/jeromefaria.github.io/pull/383))
- **deps-dev:** Upgrade vitest to 5 across root and worker ([#389](https://github.com/jeromefaria/jeromefaria.github.io/pull/389))
- **deps-dev:** Bump the worker-minor-patch group ([#380](https://github.com/jeromefaria/jeromefaria.github.io/pull/380))

### Docs

- First-person README intro + an About section linking the professional context ([#348](https://github.com/jeromefaria/jeromefaria.github.io/pull/348))

### Chores

- Finalise the 19 Sep gig as Jejum #45 ([#365](https://github.com/jeromefaria/jeromefaria.github.io/pull/365))
- **cv:** Standardise title to 'Frontend Engineer' across the résumé ([#350](https://github.com/jeromefaria/jeromefaria.github.io/pull/350))

## 2026.09.1 — Security, a11y & quality hardening — 2026-09-04


### Command palette

- Tighten palette assertions and cover the empty-search state ([#329](https://github.com/jeromefaria/jeromefaria.github.io/pull/329))
- **vr:** Mobile-safari visual coverage for the page snapshots ([#327](https://github.com/jeromefaria/jeromefaria.github.io/pull/327))
- Contract + consistency guards at the data/worker/router seams ([#326](https://github.com/jeromefaria/jeromefaria.github.io/pull/326))
- **a11y:** Address global accessibility audit findings ([#319](https://github.com/jeromefaria/jeromefaria.github.io/pull/319))
- Fix the three EN leaks on /pt (new-tab cue, EPK cities, live ensemble names) ([#317](https://github.com/jeromefaria/jeromefaria.github.io/pull/317))

### Audio player

- Refresh the README testing sections for this cycle's coverage ([#333](https://github.com/jeromefaria/jeromefaria.github.io/pull/333))
- **e2e:** Cover the audio player deep-link permalink and transport ([#330](https://github.com/jeromefaria/jeromefaria.github.io/pull/330))
- Fix 2504 chapter times and chaptered-release track state ([#315](https://github.com/jeromefaria/jeromefaria.github.io/pull/315))
- Post-go-live fixes: locale permalinks, PT card fallback, 2504 times, cover overlay ([#314](https://github.com/jeromefaria/jeromefaria.github.io/pull/314))

### Content

- Link the Hyphema artwork credit and add the Overlapse video ([#316](https://github.com/jeromefaria/jeromefaria.github.io/pull/316))

### Fixes

- **seo/i18n:** Rely on noindex for the EPK; localize the not-found page ([#337](https://github.com/jeromefaria/jeromefaria.github.io/pull/337))
- **i18n:** Localize live-description suffix + film fields; add PT golden ([#336](https://github.com/jeromefaria/jeromefaria.github.io/pull/336))
- **routing:** Redirect trailing-slash URLs to their canonical form ([#332](https://github.com/jeromefaria/jeromefaria.github.io/pull/332))
- **seo:** Make the page head reactive so it tracks the active locale ([#331](https://github.com/jeromefaria/jeromefaria.github.io/pull/331))
- **worker:** Accept the human inquiry label, not a slug ([#322](https://github.com/jeromefaria/jeromefaria.github.io/pull/322))
- **security:** Repo/CI/client hardening from the security audit ([#321](https://github.com/jeromefaria/jeromefaria.github.io/pull/321))
- **worker:** Harden contact endpoint input validation ([#320](https://github.com/jeromefaria/jeromefaria.github.io/pull/320))

### Performance

- **home:** Serve a phone-sized hero variant, desktop unchanged ([#324](https://github.com/jeromefaria/jeromefaria.github.io/pull/324))
- Home LCP, schema-barrel split, vendor chunk (quick wins) ([#323](https://github.com/jeromefaria/jeromefaria.github.io/pull/323))

### Refactors

- **data:** Split works.ts into per-section files + extract credit derivation ([#338](https://github.com/jeromefaria/jeromefaria.github.io/pull/338))
- **styles:** Use the $z-overlay token in the lightbox ([#335](https://github.com/jeromefaria/jeromefaria.github.io/pull/335))
- **i18n:** Split the message catalogs into per-locale files ([#334](https://github.com/jeromefaria/jeromefaria.github.io/pull/334))
- Post-i18n tidy — Localizable alias, StaticPage shell, Credit unification ([#318](https://github.com/jeromefaria/jeromefaria.github.io/pull/318))

### Tests

- **e2e:** Cover the EN<->PT language switch round trip ([#328](https://github.com/jeromefaria/jeromefaria.github.io/pull/328))

### Chores

- Enforce a no-comments policy and strip non-documenting comments ([#339](https://github.com/jeromefaria/jeromefaria.github.io/pull/339))

## 2026.09.0 — EN/PT internationalization — 2026-09-02


### Command palette

- Go live: enable the EN/PT bilingual layer (VITE_I18N) ([#313](https://github.com/jeromefaria/jeromefaria.github.io/pull/313))
- Navigate the command palette through the active locale ([#305](https://github.com/jeromefaria/jeromefaria.github.io/pull/305))
- Borderline audit items (useProseClick, PressQuote, shared jiti) ([#291](https://github.com/jeromefaria/jeromefaria.github.io/pull/291))
- Localize the command palette ([#284](https://github.com/jeromefaria/jeromefaria.github.io/pull/284))
- Localize descriptive Live event titles ([#281](https://github.com/jeromefaria/jeromefaria.github.io/pull/281))
- Localize the credits engine and press quotes ([#274](https://github.com/jeromefaria/jeromefaria.github.io/pull/274))
- Wire Live content to a Localized<T> model ([#273](https://github.com/jeromefaria/jeromefaria.github.io/pull/273))
- Wire Works content to a Localized<T> model ([#272](https://github.com/jeromefaria/jeromefaria.github.io/pull/272))
- Lock a fidelity harness for the credits normalization ([#259](https://github.com/jeromefaria/jeromefaria.github.io/pull/259))
- Move purchasing into releases; slim footer; complete sameAs ([#257](https://github.com/jeromefaria/jeromefaria.github.io/pull/257))
- Add a Colophon page (subtle footer link) ([#256](https://github.com/jeromefaria/jeromefaria.github.io/pull/256))
- Fix invisible lightbox controls in dark theme + guard the bug class ([#255](https://github.com/jeromefaria/jeromefaria.github.io/pull/255))

### Features

- Localize the release-meta line for Portuguese ([#307](https://github.com/jeromefaria/jeromefaria.github.io/pull/307))
- Curate EPK press quotes + rename heading to Selected press ([#300](https://github.com/jeromefaria/jeromefaria.github.io/pull/300))
- Expand, extend and reorder the Press page quotes ([#294](https://github.com/jeromefaria/jeromefaria.github.io/pull/294))
- Add EME Madeira poster and MADEIRADIG 2011 lineup spot ([#297](https://github.com/jeromefaria/jeromefaria.github.io/pull/297))
- Localize lightbox captions and media alt text ([#283](https://github.com/jeromefaria/jeromefaria.github.io/pull/283))
- Localize the JSON-LD structured data ([#282](https://github.com/jeromefaria/jeromefaria.github.io/pull/282))
- Generate the press kit and tech rider PDFs in Portuguese ([#278](https://github.com/jeromefaria/jeromefaria.github.io/pull/278))
- Render the press kit in Portuguese behind the i18n flag ([#277](https://github.com/jeromefaria/jeromefaria.github.io/pull/277))
- Format event dates in Portuguese under /pt ([#275](https://github.com/jeromefaria/jeromefaria.github.io/pull/275))
- Wire the About bio to Localized<T> ([#271](https://github.com/jeromefaria/jeromefaria.github.io/pull/271))
- Wire stable prose to a Localized<T> model ([#270](https://github.com/jeromefaria/jeromefaria.github.io/pull/270))
- Emit hreflang alternates and per-locale sitemap for /pt ([#269](https://github.com/jeromefaria/jeromefaria.github.io/pull/269))
- Translate release media buttons; rename Purchase to Download ([#268](https://github.com/jeromefaria/jeromefaria.github.io/pull/268))
- Translate the keyboard-help cheat sheet (chrome) ([#266](https://github.com/jeromefaria/jeromefaria.github.io/pull/266))

### Content

- EU-PT readability pass on the tech rider + analogue synthesiser ([#310](https://github.com/jeromefaria/jeromefaria.github.io/pull/310))
- PT Works 'Scores' section → Composições ([#306](https://github.com/jeromefaria/jeromefaria.github.io/pull/306))
- Long-bio refinements (actividade, CAVERNANCIA, NOx) ([#303](https://github.com/jeromefaria/jeromefaria.github.io/pull/303))
- Translate the contact form (chrome) ([#267](https://github.com/jeromefaria/jeromefaria.github.io/pull/267))
- Translate nav/footer + language switcher (chrome phase 1) ([#265](https://github.com/jeromefaria/jeromefaria.github.io/pull/265))

### Fixes

- Translate venue city/country exonyms for Portuguese ([#308](https://github.com/jeromefaria/jeromefaria.github.io/pull/308))
- Point Works Bandcamp links at the real bandcamp.com domain ([#304](https://github.com/jeromefaria/jeromefaria.github.io/pull/304))
- Two EU-PT copy corrections (verifyError, Adenda) ([#301](https://github.com/jeromefaria/jeromefaria.github.io/pull/301))
- Fix home page mobile viewport — hero fills, footer + language switch stay in view ([#295](https://github.com/jeromefaria/jeromefaria.github.io/pull/295))
- Apply EU-PT review-pass corrections ([#288](https://github.com/jeromefaria/jeromefaria.github.io/pull/288))
- Repair the epk-photos generator ([#287](https://github.com/jeromefaria/jeromefaria.github.io/pull/287))
- Correct the Nariz Entupido event details ([#285](https://github.com/jeromefaria/jeromefaria.github.io/pull/285))
- Add the .ts extension to the works import in vite.config ([#264](https://github.com/jeromefaria/jeromefaria.github.io/pull/264))
- Opt out of browser auto-translation ([#258](https://github.com/jeromefaria/jeromefaria.github.io/pull/258))

### Performance

- Stop double-optimizing images; raise Hyphema quality ([#309](https://github.com/jeromefaria/jeromefaria.github.io/pull/309))

### Refactors

- Share i18nEnabled across the runtime flag consumers ([#293](https://github.com/jeromefaria/jeromefaria.github.io/pull/293))
- Make body.ready the sole post-hydration signal ([#292](https://github.com/jeromefaria/jeromefaria.github.io/pull/292))
- Split _pages.scss into per-page partials ([#290](https://github.com/jeromefaria/jeromefaria.github.io/pull/290))
- Extract shared play and pause icons ([#289](https://github.com/jeromefaria/jeromefaria.github.io/pull/289))
- Remove dead code and tighten release type guards ([#286](https://github.com/jeromefaria/jeromefaria.github.io/pull/286))
- Remove standalone gerunds from the merged PT ([#276](https://github.com/jeromefaria/jeromefaria.github.io/pull/276))
- Model the NNY alias as a performedAs field on live events ([#261](https://github.com/jeromefaria/jeromefaria.github.io/pull/261))
- Model Works credits as structured, composable data ([#260](https://github.com/jeromefaria/jeromefaria.github.io/pull/260))

### Tests

- Close i18n + lightbox coverage gaps ([#298](https://github.com/jeromefaria/jeromefaria.github.io/pull/298))

### Build & CI

- **deps-dev:** Bump the worker-minor-patch group ([#280](https://github.com/jeromefaria/jeromefaria.github.io/pull/280))
- **deps:** Bump the npm-minor-patch group with 6 updates ([#279](https://github.com/jeromefaria/jeromefaria.github.io/pull/279))

### Docs

- Document the bilingual/i18n architecture in the README ([#299](https://github.com/jeromefaria/jeromefaria.github.io/pull/299))

### Chores

- Tighten four over-long comments ([#312](https://github.com/jeromefaria/jeromefaria.github.io/pull/312))
- Add .prettierignore — this repo is ESLint-formatted, not Prettier ([#302](https://github.com/jeromefaria/jeromefaria.github.io/pull/302))

### Other

- PT go-live prep: og:locale + EU-PT copy polish ([#311](https://github.com/jeromefaria/jeromefaria.github.io/pull/311))
- About + EPK bio: fix ECT attribution, feature EME ([#296](https://github.com/jeromefaria/jeromefaria.github.io/pull/296))
- Locale routing + /pt SSG dual-tree (behind VITE_I18N) ([#263](https://github.com/jeromefaria/jeromefaria.github.io/pull/263))
- I18n engine + VITE_I18N flag (vue-i18n, lean) ([#262](https://github.com/jeromefaria/jeromefaria.github.io/pull/262))

## 2026.08.1 — Command palette & audio player — 2026-08-30


### Command palette

- Close accessibility gaps from the audit ([#248](https://github.com/jeromefaria/jeromefaria.github.io/pull/248))
- Refcount useScrollLock and make it iOS-safe ([#247](https://github.com/jeromefaria/jeromefaria.github.io/pull/247))
- Extract useFocusReturn for the overlay focus-restore dance ([#244](https://github.com/jeromefaria/jeromefaria.github.io/pull/244))
- Comment sweep + palette refactor tidy-up from the A+ work ([#242](https://github.com/jeromefaria/jeromefaria.github.io/pull/242))
- Name the global z-index layers ([#230](https://github.com/jeromefaria/jeromefaria.github.io/pull/230))
- Trap focus, restore it, and lock scroll in the expanded player ([#227](https://github.com/jeromefaria/jeromefaria.github.io/pull/227))
- Enforce TS + Vue invariants with lint rules (Wave 1) ([#222](https://github.com/jeromefaria/jeromefaria.github.io/pull/222))
- Extend the command palette: audio transport + SoundCloud openers ([#219](https://github.com/jeromefaria/jeromefaria.github.io/pull/219))
- Expand the privacy notice; the palette mention opens it ([#218](https://github.com/jeromefaria/jeromefaria.github.io/pull/218))
- Model Works mixing & mastering as generated engineering credits ([#216](https://github.com/jeromefaria/jeromefaria.github.io/pull/216))
- Document the audio player and shareable permalinks ([#215](https://github.com/jeromefaria/jeromefaria.github.io/pull/215))
- Shareable per-release permalinks that play on open ([#213](https://github.com/jeromefaria/jeromefaria.github.io/pull/213))
- Weight palette search fields so entities outrank prose ([#202](https://github.com/jeromefaria/jeromefaria.github.io/pull/202))
- Add a Clear recents command to the palette ([#201](https://github.com/jeromefaria/jeromefaria.github.io/pull/201))
- Hidden ⌘K command palette + ? shortcut help ([#199](https://github.com/jeromefaria/jeromefaria.github.io/pull/199))

### Audio player

- Shareable deep links to lightbox photos, posters, and videos ([#250](https://github.com/jeromefaria/jeromefaria.github.io/pull/250))
- Swipe down to collapse the expanded player on touch devices ([#246](https://github.com/jeromefaria/jeromefaria.github.io/pull/246))
- Extract TransportControls and PlayerSeek from the player surfaces ([#245](https://github.com/jeromefaria/jeromefaria.github.io/pull/245))
- Announce seek slider position as time, not raw seconds ([#226](https://github.com/jeromefaria/jeromefaria.github.io/pull/226))
- Extract useReleasePlayback + unify play intent ([#214](https://github.com/jeromefaria/jeromefaria.github.io/pull/214))
- Seek 2504's movements within its single audio file ([#212](https://github.com/jeromefaria/jeromefaria.github.io/pull/212))
- Native player on audio-backed releases; player public by default ([#211](https://github.com/jeromefaria/jeromefaria.github.io/pull/211))
- Expandable full-screen player with a dismiss control ([#210](https://github.com/jeromefaria/jeromefaria.github.io/pull/210))
- Play specific tracks from the Works listings ([#209](https://github.com/jeromefaria/jeromefaria.github.io/pull/209))
- Center the player bar's title and controls on mobile ([#207](https://github.com/jeromefaria/jeromefaria.github.io/pull/207))
- Player polish — buffering spinner, lock-screen artwork, black favicon ([#205](https://github.com/jeromefaria/jeromefaria.github.io/pull/205))
- Make the player bar responsive on narrow screens ([#204](https://github.com/jeromefaria/jeromefaria.github.io/pull/204))
- Audio player — pipeline, global store, docked bar (behind a flag) ([#203](https://github.com/jeromefaria/jeromefaria.github.io/pull/203))

### Features

- **worker:** Rate-limit the contact endpoint by client IP ([#254](https://github.com/jeromefaria/jeromefaria.github.io/pull/254))
- Add a mobile Lighthouse profile ([#239](https://github.com/jeromefaria/jeromefaria.github.io/pull/239))
- Fail the build on unresolved credit markers ([#236](https://github.com/jeromefaria/jeromefaria.github.io/pull/236))
- Generate sitemap.xml from prerendered routes ([#225](https://github.com/jeromefaria/jeromefaria.github.io/pull/225))
- Route internal prose links through the SPA (no reload flash) ([#220](https://github.com/jeromefaria/jeromefaria.github.io/pull/220))
- Encode Overlapse XIII with per-track remixer credits ([#206](https://github.com/jeromefaria/jeromefaria.github.io/pull/206))
- Model release credits as structured contributors ([#200](https://github.com/jeromefaria/jeromefaria.github.io/pull/200))

### Content

- Reconcile MADEIRADIG lineups with the archive; model co-billed pairs ([#253](https://github.com/jeromefaria/jeromefaria.github.io/pull/253))
- Refresh page meta descriptions (add licensing + mastering; align framing) ([#184](https://github.com/jeromefaria/jeromefaria.github.io/pull/184))

### Fixes

- Label the contact inquiry "Mixing & Mastering" ([#252](https://github.com/jeromefaria/jeromefaria.github.io/pull/252))
- Harden the contact Worker and credit-link rendering ([#249](https://github.com/jeromefaria/jeromefaria.github.io/pull/249))
- Reserve image space with intrinsic dimensions (CLS) ([#228](https://github.com/jeromefaria/jeromefaria.github.io/pull/228))
- Use a plain bullet for the footer separator ([#217](https://github.com/jeromefaria/jeromefaria.github.io/pull/217))
- Stop collapsed accordion sections leaking document scroll height ([#208](https://github.com/jeromefaria/jeromefaria.github.io/pull/208))
- Honor prefers-reduced-motion for press hash-scroll ([#186](https://github.com/jeromefaria/jeromefaria.github.io/pull/186))

### Performance

- Render-blocking CSS for a zero-CLS first paint ([#240](https://github.com/jeromefaria/jeromefaria.github.io/pull/240))

### Refactors

- Split _components.scss grab-bag into focused partials ([#229](https://github.com/jeromefaria/jeromefaria.github.io/pull/229))
- Type the works artist as Credit, consistent with Poster.artist ([#193](https://github.com/jeromefaria/jeromefaria.github.io/pull/193))
- Extract ResponsivePicture and unify the image load-in fade ([#192](https://github.com/jeromefaria/jeromefaria.github.io/pull/192))
- Dedupe build scripts and E2E hydration boilerplate ([#189](https://github.com/jeromefaria/jeromefaria.github.io/pull/189))
- Extract recurring SCSS mixins ([#188](https://github.com/jeromefaria/jeromefaria.github.io/pull/188))
- Audit quick wins — dead code, dedup, worker hardening ([#185](https://github.com/jeromefaria/jeromefaria.github.io/pull/185))
- Remove the italic on EPK press quotes ([#183](https://github.com/jeromefaria/jeromefaria.github.io/pull/183))

### Tests

- De-flake the Firefox lightbox specs ([#238](https://github.com/jeromefaria/jeromefaria.github.io/pull/238))
- Refresh About visual baselines for the new-tab cue spans ([#191](https://github.com/jeromefaria/jeromefaria.github.io/pull/191))

### Build & CI

- **deps-dev:** Bump typescript from 5.9.3 to 7.0.2 in /worker ([#234](https://github.com/jeromefaria/jeromefaria.github.io/pull/234))
- **deps-dev:** Bump the npm-minor-patch group across 1 directory with 5 updates ([#235](https://github.com/jeromefaria/jeromefaria.github.io/pull/235))
- Make visual regression a blocking check ([#223](https://github.com/jeromefaria/jeromefaria.github.io/pull/223))

### Docs

- Refresh README for the enforcement + tooling from the A+ work ([#243](https://github.com/jeromefaria/jeromefaria.github.io/pull/243))
- Add a styles token reference ([#231](https://github.com/jeromefaria/jeromefaria.github.io/pull/231))
- Add light domain context to the README ([#198](https://github.com/jeromefaria/jeromefaria.github.io/pull/198))
- Tighten the README and soften the intro ([#197](https://github.com/jeromefaria/jeromefaria.github.io/pull/197))
- Use a plain-text architecture diagram instead of Mermaid ([#196](https://github.com/jeromefaria/jeromefaria.github.io/pull/196))
- Reframe the README as a technical case study ([#195](https://github.com/jeromefaria/jeromefaria.github.io/pull/195))
- Correct the worker deploy note on secret persistence ([#187](https://github.com/jeromefaria/jeromefaria.github.io/pull/187))

### Style

- Fluid content-rhythm spacing via clamp() ([#232](https://github.com/jeromefaria/jeromefaria.github.io/pull/232))
- Unify uppercase labels at font-weight 500 ([#194](https://github.com/jeromefaria/jeromefaria.github.io/pull/194))

### Chores

- Single-source Node version + manage worker deps ([#233](https://github.com/jeromefaria/jeromefaria.github.io/pull/233))
- Add husky pre-commit (lint-staged) + pre-push (type-check) gate ([#224](https://github.com/jeromefaria/jeromefaria.github.io/pull/224))
- Enforce SCSS with stylelint (standard-scss, BEM-aware) ([#221](https://github.com/jeromefaria/jeromefaria.github.io/pull/221))

### Other

- Lightbox deep links v2: browser-history integration ([#251](https://github.com/jeromefaria/jeromefaria.github.io/pull/251))
- Editorial corrections: bios + credits ([#241](https://github.com/jeromefaria/jeromefaria.github.io/pull/241))
- Use per-link new-tab cues, drop the blanket page notes ([#190](https://github.com/jeromefaria/jeromefaria.github.io/pull/190))

## 2026.08.0 — Press kit & contact — 2026-08-26


### Audio player

- Correct and reconcile the project license ([#166](https://github.com/jeromefaria/jeromefaria.github.io/pull/166))

### Features

- Add a downloadable technical rider ([#174](https://github.com/jeromefaria/jeromefaria.github.io/pull/174))
- Embed Inter in the EPK one-sheet PDF ([#173](https://github.com/jeromefaria/jeromefaria.github.io/pull/173))
- Add typed live-event query helpers ([#171](https://github.com/jeromefaria/jeromefaria.github.io/pull/171))
- EPK downloadable press kit and deep-links ([#169](https://github.com/jeromefaria/jeromefaria.github.io/pull/169))
- Add unlisted press kit (EPK) page at /epk ([#168](https://github.com/jeromefaria/jeromefaria.github.io/pull/168))
- Add event posters and streamline media controls ([#152](https://github.com/jeromefaria/jeromefaria.github.io/pull/152))
- Open external links in Live and About prose in a new tab ([#144](https://github.com/jeromefaria/jeromefaria.github.io/pull/144))
- Open external links in a new tab with a page-level cue ([#137](https://github.com/jeromefaria/jeromefaria.github.io/pull/137))
- Show NotFoundView for unknown URLs (fix SPA-redirect timing) ([#119](https://github.com/jeromefaria/jeromefaria.github.io/pull/119))
- Add videos to Works & Live, a lightbox counter, and video credits ([#113](https://github.com/jeromefaria/jeromefaria.github.io/pull/113))
- Serve responsive image variants, generated at build time ([#107](https://github.com/jeromefaria/jeromefaria.github.io/pull/107))
- Add Playwright visual-regression tests (PR-only, non-deploy-gating) ([#105](https://github.com/jeromefaria/jeromefaria.github.io/pull/105))
- Enable type-aware ESLint rules on the app source ([#104](https://github.com/jeromefaria/jeromefaria.github.io/pull/104))
- Add a screen-reader 'opens in a new tab' cue to external links ([#80](https://github.com/jeromefaria/jeromefaria.github.io/pull/80))
- Give each page a single heading and demote the masthead title ([#83](https://github.com/jeromefaria/jeromefaria.github.io/pull/83))
- Enlarge lightbox controls to meet minimum target size ([#79](https://github.com/jeromefaria/jeromefaria.github.io/pull/79))
- Expose contact-form validation errors to assistive tech ([#82](https://github.com/jeromefaria/jeromefaria.github.io/pull/82))
- Add grouped Dependabot config to reduce update-PR noise ([#66](https://github.com/jeromefaria/jeromefaria.github.io/pull/66))
- Make the lightbox a proper accessible modal dialog ([#64](https://github.com/jeromefaria/jeromefaria.github.io/pull/64))
- Instrument whole codebase for coverage and set an honest floor ([#65](https://github.com/jeromefaria/jeromefaria.github.io/pull/65))
- Add two upcoming 2026 solo dates in Portugal
- Add build-time check for internal content anchor links
- Add Contraplacado to Solo works
- Add photos to EME.LL / Olhares de Outono 2009
- Add BRØQN catalog numbers to all releases
- Add En Veille to Solo discography
- Add comprehensive documentation for local CI and content management
- Add loading spinner to hero image
- Add favicon to prevent Lighthouse console errors
- Add comprehensive CI workflow with quality checks
- Add Lighthouse CI configuration and dependencies
- Add E2E tests with Playwright
- Add unit tests for utility functions
- Add unit tests for composables
- Add testing infrastructure with Vitest and Playwright

### Content

- Contact Phase 3: cutover to the Worker + invisible Turnstile ([#182](https://github.com/jeromefaria/jeromefaria.github.io/pull/182))
- Contact Phase 2: Cloudflare Worker for Turnstile-verified email relay ([#181](https://github.com/jeromefaria/jeromefaria.github.io/pull/181))
- Adaptive inquiry form with typed routing (Phase 1) ([#178](https://github.com/jeromefaria/jeromefaria.github.io/pull/178))
- Weave the 2026 releases into the About narrative ([#176](https://github.com/jeromefaria/jeromefaria.github.io/pull/176))
- Model the Aragão Funchal run as its full 22–25 Sep four nights ([#165](https://github.com/jeromefaria/jeromefaria.github.io/pull/165))
- Point the Festival Múltiplo title at Zaratan's official page ([#150](https://github.com/jeromefaria/jeromefaria.github.io/pull/150))
- Flesh out the 23 Aug 2026 gig as Festival Múltiplo ([#148](https://github.com/jeromefaria/jeromefaria.github.io/pull/148))
- Refresh README coverage and ratchet the floor to the achieved ~83% ([#89](https://github.com/jeromefaria/jeromefaria.github.io/pull/89))

### Fixes

- Fix the rem baseline (16px root) ([#164](https://github.com/jeromefaria/jeromefaria.github.io/pull/164))
- Audit fixes — a11y assertions, CSS var, tooling cleanup ([#154](https://github.com/jeromefaria/jeromefaria.github.io/pull/154))
- Stop tracking Claude Code settings ([#130](https://github.com/jeromefaria/jeromefaria.github.io/pull/130))
- Fix mobile menu closing instantly when opened on a scrolled page ([#116](https://github.com/jeromefaria/jeromefaria.github.io/pull/116))
- Close the mobile menu on an outside tap or a scroll ([#115](https://github.com/jeromefaria/jeromefaria.github.io/pull/115))
- Re-gate deployment on the cross-browser E2E suite ([#96](https://github.com/jeromefaria/jeromefaria.github.io/pull/96))
- Fix Tier-2/3 correctness issues ([#76](https://github.com/jeromefaria/jeromefaria.github.io/pull/76))
- Fix invalid nested anchors in live-event titles ([#63](https://github.com/jeromefaria/jeromefaria.github.io/pull/63))
- Fix cover images staying invisible when already cached ([#62](https://github.com/jeromefaria/jeromefaria.github.io/pull/62))
- Patch Dependabot security alerts via in-range dependency updates ([#60](https://github.com/jeromefaria/jeromefaria.github.io/pull/60))
- Fix missing label and catalog number in mastering entry for Overlapse XIII ([#46](https://github.com/jeromefaria/jeromefaria.github.io/pull/46))
- Fix typo: rename Louis to Louie de Bettencourt in works credits ([#45](https://github.com/jeromefaria/jeromefaria.github.io/pull/45))
- Fix CI: optimise Contraplacado cover and underline credits links
- Fix CI: drop uuid v14 override breaking Cypress and Lighthouse on Node 20 ([#44](https://github.com/jeromefaria/jeromefaria.github.io/pull/44))
- Fix npm audit vulnerabilities (postcss, uuid)
- Fix En Veille release year to 2026
- Fix navigation test stale element error in Cypress 14
- Fix contact form blur tests for Cypress 14
- Fix E2E test failures and update Cypress to 14.x
- Fix all npm audit security vulnerabilities
- Fix ESLint errors in test files blocking CI
- Fix security vulnerabilities via npm audit fix and vite-ssg update
- Fix credits formatting for En Veille to be consistent
- Use higher quality JPG for hero image instead of compressed WebP
- Eliminate FOUC by inlining critical CSS and preloading fonts
- Adjust skip link scroll threshold in E2E test
- Add json-summary reporter for coverage checks

### Performance

- Subset and self-host Iosevka Aile (3.5MB CDN → 243KB local) ([#103](https://github.com/jeromefaria/jeromefaria.github.io/pull/103))
- Improve mobile-nav keyboard accessibility ([#81](https://github.com/jeromefaria/jeromefaria.github.io/pull/81))
- Optimize SSG hydration and First Contentful Paint
- Improve WCAG accessibility compliance

### Refactors

- Tighten the visual-regression tolerance to an absolute budget ([#180](https://github.com/jeromefaria/jeromefaria.github.io/pull/180))
- Extract bios into a first-class data module ([#175](https://github.com/jeromefaria/jeromefaria.github.io/pull/175))
- Model live events as setup + format axes ([#170](https://github.com/jeromefaria/jeromefaria.github.io/pull/170))
- Model Live performance type and lineup as structured data ([#162](https://github.com/jeromefaria/jeromefaria.github.io/pull/162))
- Model the tracklist as structured data ([#160](https://github.com/jeromefaria/jeromefaria.github.io/pull/160))
- Discriminate CommissionMeta on the work kind ([#158](https://github.com/jeromefaria/jeromefaria.github.io/pull/158))
- Model image credits explicitly (Credit + role) ([#157](https://github.com/jeromefaria/jeromefaria.github.io/pull/157))
- Extract FormField from ContactView ([#156](https://github.com/jeromefaria/jeromefaria.github.io/pull/156))
- Behavior-preserving cleanups from the audit ([#155](https://github.com/jeromefaria/jeromefaria.github.io/pull/155))
- Decouple the link URL from the Live event title ([#153](https://github.com/jeromefaria/jeromefaria.github.io/pull/153))
- Rename AccordionListPage to AccordionPage ([#151](https://github.com/jeromefaria/jeromefaria.github.io/pull/151))
- Extract AccordionListPage from WorksView and LiveView ([#147](https://github.com/jeromefaria/jeromefaria.github.io/pull/147))
- Drop the redundant date fallback in the live year sort ([#145](https://github.com/jeromefaria/jeromefaria.github.io/pull/145))
- Remove the dead AboutLegacyImageSection ([#143](https://github.com/jeromefaria/jeromefaria.github.io/pull/143))
- Share Photographer and Video primitives across the data types ([#142](https://github.com/jeromefaria/jeromefaria.github.io/pull/142))
- Derive the live year grouping from event dates ([#140](https://github.com/jeromefaria/jeromefaria.github.io/pull/140))
- Hoist repeated per-image alt to an event-level imageAlt ([#139](https://github.com/jeromefaria/jeromefaria.github.io/pull/139))
- Drop unused image transform fields from the live and lightbox paths ([#138](https://github.com/jeromefaria/jeromefaria.github.io/pull/138))
- Model release meta as a kind-discriminated union with a normalized render ([#136](https://github.com/jeromefaria/jeromefaria.github.io/pull/136))
- Normalize release meta into structured fields ([#135](https://github.com/jeromefaria/jeromefaria.github.io/pull/135))
- Collapse the Release union into one capability-typed interface ([#134](https://github.com/jeromefaria/jeromefaria.github.io/pull/134))
- Drop two unnecessary comments ([#132](https://github.com/jeromefaria/jeromefaria.github.io/pull/132))
- Rename terse variables and collapse redundant blocks ([#129](https://github.com/jeromefaria/jeromefaria.github.io/pull/129))
- Remove redundant comments across the codebase ([#128](https://github.com/jeromefaria/jeromefaria.github.io/pull/128))
- Extract a MediaLinks component for the gallery/video controls ([#127](https://github.com/jeromefaria/jeromefaria.github.io/pull/127))
- Extract a ReleaseCover component and collapse the duplicate cover markup ([#126](https://github.com/jeromefaria/jeromefaria.github.io/pull/126))
- Extract scroll helpers and centralize hash-state/section lookup ([#124](https://github.com/jeromefaria/jeromefaria.github.io/pull/124))
- Extract shared PageShell and ExternalLink components ([#123](https://github.com/jeromefaria/jeromefaria.github.io/pull/123))
- Extract toWebp helper and lightbox-item adapters ([#121](https://github.com/jeromefaria/jeromefaria.github.io/pull/121))
- Extract page schema/meta builders and a LightboxHost component ([#120](https://github.com/jeromefaria/jeromefaria.github.io/pull/120))
- Remove stray macOS visual snapshots and gitignore local ones ([#118](https://github.com/jeromefaria/jeromefaria.github.io/pull/118))
- Trim redundant and over-long comments ([#117](https://github.com/jeromefaria/jeromefaria.github.io/pull/117))
- Lift the lightbox controls clear of the mobile safe area and even the spacing ([#114](https://github.com/jeromefaria/jeromefaria.github.io/pull/114))
- Scope vue/one-component-per-file to source SFCs, not tests ([#111](https://github.com/jeromefaria/jeromefaria.github.io/pull/111))
- Replace Iosevka Aile with self-hosted Inter ([#108](https://github.com/jeromefaria/jeromefaria.github.io/pull/108))
- Consolidate CI and deploy workflows to remove duplication ([#101](https://github.com/jeromefaria/jeromefaria.github.io/pull/101))
- Deduplicate the ESLint config and extract useScrollLock ([#100](https://github.com/jeromefaria/jeromefaria.github.io/pull/100))
- Modernise remaining legacy patterns and enforce them via ESLint ([#99](https://github.com/jeromefaria/jeromefaria.github.io/pull/99))
- Migrate E2E from Cypress to Playwright ([#98](https://github.com/jeromefaria/jeromefaria.github.io/pull/98))
- Backfill tests to ~95% coverage and align the Codecov config ([#90](https://github.com/jeromefaria/jeromefaria.github.io/pull/90))
- Extract shared useHashScroll from useAccordion and PressView ([#87](https://github.com/jeromefaria/jeromefaria.github.io/pull/87))
- Remove the unused 'default' lightbox variant ([#86](https://github.com/jeromefaria/jeromefaria.github.io/pull/86))
- Model event venues as structured data instead of parsing strings ([#84](https://github.com/jeromefaria/jeromefaria.github.io/pull/84))
- Remove dead defaultOpen flag and lint scripts/ ([#77](https://github.com/jeromefaria/jeromefaria.github.io/pull/77))
- Backfill unit tests for all views ([#75](https://github.com/jeromefaria/jeromefaria.github.io/pull/75))
- Backfill unit tests for SiteHeader, SiteFooter, ReleaseItem ([#74](https://github.com/jeromefaria/jeromefaria.github.io/pull/74))
- Backfill unit tests for utils and key components ([#67](https://github.com/jeromefaria/jeromefaria.github.io/pull/67))
- Reorder 17:14 tracklist to match Bandcamp (8:58, 2:58, 5:18)
- Decouple deploy from flaky E2E tests ([#43](https://github.com/jeromefaria/jeromefaria.github.io/pull/43))
- Migrate E2E tests from Playwright to Cypress and expand test coverage
- Migrate codebase to TypeScript

### Tests

- Strengthen the lightbox nav tests and retire a spent characterization test ([#159](https://github.com/jeromefaria/jeromefaria.github.io/pull/159))
- Pin accordion-view wiring before the AccordionListPage extraction ([#146](https://github.com/jeromefaria/jeromefaria.github.io/pull/146))
- Backfill coverage gaps and ratchet the regression floor ([#133](https://github.com/jeromefaria/jeromefaria.github.io/pull/133))

### Build & CI

- Fail the build on a missing EPK photo source ([#177](https://github.com/jeromefaria/jeromefaria.github.io/pull/177))
- **deps-dev:** Bump the npm-minor-patch group across 1 directory with 10 updates ([#167](https://github.com/jeromefaria/jeromefaria.github.io/pull/167))
- Generate the EPK bundle at build time instead of committing it ([#172](https://github.com/jeromefaria/jeromefaria.github.io/pull/172))

### Style

- Format visually-hidden page headings to satisfy the vue lint rule ([#110](https://github.com/jeromefaria/jeromefaria.github.io/pull/110))

### Chores

- Global comment sweep ([#163](https://github.com/jeromefaria/jeromefaria.github.io/pull/163))
- Remove comments that restate the code ([#161](https://github.com/jeromefaria/jeromefaria.github.io/pull/161))
- Trim unnecessary comment blocks added during the meta rework ([#141](https://github.com/jeromefaria/jeromefaria.github.io/pull/141))
- Bump the npm-minor-patch group with 7 updates ([#112](https://github.com/jeromefaria/jeromefaria.github.io/pull/112))
- Enforce deterministic CI budgets and fix the defects they surfaced ([#102](https://github.com/jeromefaria/jeromefaria.github.io/pull/102))
- Bump vite to 8, vue-router to 5, and @types/node to 26 ([#97](https://github.com/jeromefaria/jeromefaria.github.io/pull/97))
- Lint the cypress/ E2E suite ([#85](https://github.com/jeromefaria/jeromefaria.github.io/pull/85))
- Bump dev-dependency majors: eslint 10, cypress 15, start-server 3, import-sort 14 ([#88](https://github.com/jeromefaria/jeromefaria.github.io/pull/88))
- Bump the github-actions group with 9 updates ([#69](https://github.com/jeromefaria/jeromefaria.github.io/pull/69))
- Update README: refresh coverage stats and E2E spec list
- Update Patreon link to blog.jeromefaria.com
- Update Bandcamp links to music.jeromefaria.com and add Archive.org links
- Update 2504 cover image
- Update 2504 credits
- Update 2504 cover image
- Update README with testing and CI/CD documentation
- Run tests before deployment in CI workflow

### Other

- Even out the About short-bio divider spacing ([#179](https://github.com/jeromefaria/jeromefaria.github.io/pull/179))
- Address remaining code-quality findings to reach grade A ([#131](https://github.com/jeromefaria/jeromefaria.github.io/pull/131))
- Drive contact-form validation from a single field list ([#125](https://github.com/jeromefaria/jeromefaria.github.io/pull/125))
- Remove dead code, use isImageSection guard, dedup lightbox type ([#122](https://github.com/jeromefaria/jeromefaria.github.io/pull/122))
- Focus the mobile-nav container instead of the first link on open ([#109](https://github.com/jeromefaria/jeromefaria.github.io/pull/109))
- Defer cover images in collapsed accordion sections ([#106](https://github.com/jeromefaria/jeromefaria.github.io/pull/106))
- De-flake E2E specs and reprocess external links on navigation ([#95](https://github.com/jeromefaria/jeromefaria.github.io/pull/95))
- Deepen unit tests: behavioural assertions and branch-gap coverage ([#94](https://github.com/jeromefaria/jeromefaria.github.io/pull/94))
- Break focus/trigger chains to avoid stale element errors in Cypress 14
- Optimize build configuration and image compression
- Add post-build script for CSS non-render-blocking
- Make font loading async to eliminate render-blocking
- Consolidate workflows and configure Lighthouse

## 2025.12.0 — Vue 3 foundation — 2025-12-31


### Audio player

- Apply consistent BEM naming convention to SCSS and Vue components
- Extract image-reveal mixin to reduce duplicate code
- Remove loading spinner from all Works images consistently
- Fix aspect ratio for non-square images in Film & Theatre
- Add loading indicator to Bandcamp player
- Add sandbox attribute to Bandcamp iframe for security

### Features

- Add comprehensive JSDoc type documentation
- Add privacy-enhanced YouTube videos to live events
- Add video playback support to lightbox and live events
- Add optimized images for Caligari performances
- Add event dates and photos to live performances
- Add photo gallery to Aragão performance at Teatro Baltazar Dias
- Add photo gallery to Caligari performance at Scat Music Club
- Add Glitch: Designing Imperfection book gallery with interior spreads
- Add URLs for collaborators in Works section
- Add website link for Victor Martins in Hyphema credits
- Add Instagram URL for photographer Miguel Apolinário
- Make author name in footer a clickable link to Contact page
- Add photographer credits to About and Live page images
- Create EventItem component for architectural consistency
- Add Live page photo galleries with refined lightbox UI
- Implement shareable deep links for Live events and Works releases
- Add CAVERNANCIA Bandcamp link and fix capitalization across site
- Add close button to lightbox for mobile accessibility
- Add keyboard control hints to lightbox
- Add visual validation feedback to contact form
- Add contact page with FormSubmit integration
- Add artwork credits and Bandcamp embeds for NNY releases
- Add Hugo Olim to MADEIRADIG 2005 entry
- Add CLAUDE.md to gitignore
- Add early return ESLint rules (no-else-return, no-lonely-if)
- Add eslint-plugin-simple-import-sort for automatic import ordering
- Add ESLint configuration and enforce semicolons
- Add consistent JSDoc comments to composables
- Add noIndex option to usePageHead and refactor NotFoundView
- Add vertical movement to page transitions
- Add animated underline effect to prose links
- Add subtle slide-up animation to image fade-in
- Add preload spinner to images in Works
- Show play button hover only for Bandcamp links
- Add button :active state feedback
- Add underline indicator to active nav link
- Add prefers-reduced-motion support for accessibility
- Add loading spinner and fade-in effect on initial page load
- Add scroll-margin to release items for deep linking
- Add scroll-margin and hash watcher to Press page
- Expand internal links in About page
- Add linkable IDs and hash navigation to Press page
- Add robots.txt and sitemap.xml for search engines
- Add fallback meta tags to index.html for SEO
- Add canonical URLs and enhance meta tags in usePageHead
- Add font-weight 600 to Inter font load
- Add Bandcamp links for Aires and W. R. Pyo in Overlapse XIII
- Add Overlapse XIII contributors to About page
- Add Discogs links and shorten Madeira Dig titles
- Add Madeira Dig compilation appearances (2009, 2011)
- Add Amess performances to Live page (2021-2022)
- Add JSON-LD structured data for SEO

### Content

- Revise About section narrative for clarity and flow
- Revise About page content and fix internal links

### Fixes

- Fix missing closing bracket in 2021 events array
- Fix Works page credits and update broken links
- Fix lightbox photographer credit positioning
- Fix reactivity: convert let to ref() for isInitialLoad
- Fix semantic HTML: remove improper role attribute
- Fix hero image gap on iPhone by accounting for safe area insets
- Hide keyboard hints on touch devices regardless of screen size
- Hide lightbox keyboard hints on mobile devices
- Fix critical website issues and optimize images
- Fix desktop accordion scroll offset clipping section title
- Fix mobile accordion scroll clipping on Works and Live pages
- Fix homepage footer spacing to match other pages
- Fix image load detection with nextTick and naturalHeight check
- Fix image load detection for cached images
- Fix package.json URLs for consistency
- Fix PressView to conditionally render source links
- Fix accordion scroll clipping by sticky header
- Fix British spelling and remove repeated phrase in About
- Fix content data consistency and add missing details
- Fix BandcampPlayer to use actual iframe load event
- Fix homepage scroll and adjust footer padding

### Performance

- Optimize website performance
- Improve code consistency and documentation
- Improve structured data completeness
- Increase hero bottom spacing to match Press page footer padding
- Improve magic number comment in nav-toggle
- Improve performance with WebP images and CSS cleanup
- Improve code consistency: use ID_PREFIX constants and explicit imports
- Increase footer link touch targets for mobile
- Improve accordion hash navigation with deep linking support
- Improve compilations section consistency
- Improve performance: preload hero image and optimize image loading
- Improve accessibility: WCAG AA colors and accordion focus management
- Improve UX: loading states, external links, and 404 page
- Improve code quality: normalize data, add error handling, implement head management

### Refactors

- Generate worksSections dynamically from worksData keys
- Generate liveYears dynamically from liveData keys
- Polish SCSS comments and documentation (low-priority)
- Replace magic pixel values with spacing variables
- Add overlay color variables for better themability
- Add opacity scale variables and replace hardcoded values
- Move .link-discrete utility to correct file
- Move Accordion component to correct file
- Move Lightbox component to correct file
- Fix critical SCSS issues
- Extract schema generation and form logic
- Extract duplicate code into reusable utilities
- Sort events at render time instead of using build scripts
- Use ISO date format for events with display formatter
- Reorder live events chronologically within each year
- Restructure About section for chronological flow
- Restructure Works page categories and normalize credits
- Refine Glitch book credits and metadata
- Standardize footer class names to BEM convention
- Use individual artist pages for Michael Betancourt and Taylor Deupree
- Apply ESLint code style fixes
- Remove broken link for Structura
- Standardize credit formatting in Works section
- Refactor lightbox implementation with shared component
- Remove duplicate images from Live page galleries
- Use FORM_SUBMIT constants in ContactView
- Standardize data structure naming: items property
- Extract magic numbers to constants
- Normalize lightbox image sizing for consistent display
- Remove favicon and apple-touch-icon
- Restructure About page and expand live events archive
- Replace Inter with Iosevka Aile font
- Refactor homepage hero to use calculated footer height with responsive background sizing
- Apply ESLint formatting rules across codebase
- Consolidate component dimension variables
- Extract play-triangle-centered mixin for reusable play icon
- Extract absolute-fill mixin to reduce duplicate positioning
- Use dynamic year for initial accordion section in LiveView
- Extract duplicated image loading logic into useImageLoader composable
- Remove bold styling from publication names in About
- Simplify single-statement blocks and computed properties
- Replace if-else blocks with early returns and ternaries
- Use arrow function expressions consistently
- Use function declarations consistently
- Refactor find functions to use Array.find()
- Extract nav max-height to SCSS variable
- Extract scroll-margin-header SCSS mixin
- Extract timing constants and refactor duplicate logic
- Remove redundant code comments
- Replace setTimeout with nextTick for external link processing
- Consolidate duplicate SCSS blocks in _pages.scss
- Document magic numbers and extract loading dot size
- Remove unused touch-target mixin
- Use $transition-base variable in page transitions
- Extract overlay color to $overlay-dark variable
- Extract hover-text mixin for muted-to-text hover pattern
- Extract focus-ring mixin for consistent focus styling
- Create SCSS mixin for play button triangle
- Extract hero bottom spacing to SCSS variable
- Extract utility functions to src/utils/formatters.js
- Extract useAccordion composable for shared accordion logic
- Extract usePageHead composable for DRY head meta setup

### Docs

- Document intentional use of em units in prose styles

### Chores

- Update photographer and venue URLs from HTTP to HTTPS
- Update views to use standardized items property
- Update About page content and bio
- Update press and about sections
- Set up vite-ssg for static site generation

### Other

- Change event/release titles from buttons to actual links
- Allow tapping image to close lightbox on mobile
- Enhance About page with image lightbox and optimize images
- Disable page transition translation on homepage and remove unused .lead styles
- Revert About page to preferred phrasing
_Genesis: migration from Jekyll to a typed Vue 3 SPA (2025-12-07)._
