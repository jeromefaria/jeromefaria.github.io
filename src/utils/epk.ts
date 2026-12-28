import { bios } from '@/data/bios';
import { liveEvents } from '@/data/live';
import { pressQuotes } from '@/data/press';
import { allReleases } from '@/data/works';
import { localize } from '@/i18n/localized';
import { DEFAULT_LOCALE, type Locale } from '@/i18n/messages';
import type { EpkContent, EpkLiveHighlight, EpkManifest, EpkPhoto, EpkWorkHighlight, EpkWorkRef } from '@/types/epk';
import type { LiveEvent } from '@/types/live';
import type { Release } from '@/types/works';
import { foldDiacritics } from '@/utils/diacritics';
import { resolveCredit } from '@/utils/people';
import { isoYear, releaseYear } from '@/utils/releaseDate';
import { venueCompactLabel } from '@/utils/venueFormat';

const findById = <T extends { id: string }>(items: T[], id: string): T => {
  const match = items.find(item => item.id === id);

  if (!match) {
    throw new Error(`EPK manifest references unknown id: ${id}`);
  }

  return match;
};

const slugify = (value: string): string =>
  foldDiacritics(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const photoDownloadFilename = (photo: EpkPhoto, index: number): string => {
  const credit = photo.photographer ? `-by-${slugify(resolveCredit(photo.photographer).name)}` : '';

  return `jerome-faria-${index + 1}${credit}.jpg`;
};

export const photoDownloadHref = (photo: EpkPhoto, index: number): string =>
  `/epk/photos/${photoDownloadFilename(photo, index)}`;

export const epkKitBasename = 'jerome-faria-press-kit';
export const epkRiderBasename = 'jerome-faria-tech-rider';

export const localeSuffix = (locale: Locale): string => (locale === DEFAULT_LOCALE ? '' : `-${locale}`);

export const epkKitFile = (locale: Locale = DEFAULT_LOCALE): string => `${epkKitBasename}${localeSuffix(locale)}`;
export const epkRiderFile = (locale: Locale = DEFAULT_LOCALE): string => `${epkRiderBasename}${localeSuffix(locale)}`;

export const epkDossierBasename = 'jerome-faria-biography-timeline';
export const epkDossierFile = (locale: Locale = DEFAULT_LOCALE): string => `${epkDossierBasename}${localeSuffix(locale)}`;

export const epkZipHref = (locale: Locale = DEFAULT_LOCALE): string => `/epk/${epkKitFile(locale)}.zip`;
export const epkPdfHref = (locale: Locale = DEFAULT_LOCALE): string => `/epk/${epkKitFile(locale)}.pdf`;
export const epkRiderHref = (locale: Locale = DEFAULT_LOCALE): string => `/epk/${epkRiderFile(locale)}.pdf`;
export const epkDossierHref = (locale: Locale = DEFAULT_LOCALE): string => `/epk/${epkDossierFile(locale)}.pdf`;

export const toLiveHighlight = (event: LiveEvent, locale: Locale = DEFAULT_LOCALE): EpkLiveHighlight => ({
  id: event.id,
  year: isoYear(event.date),
  title: localize(event.title, locale),
  location: venueCompactLabel(event.venue, locale),
});

const normalizeWorkRef = (ref: EpkWorkRef): { id: string; title?: string } =>
  typeof ref === 'string' ? { id: ref } : ref;

export const toWorkHighlight = (release: Release, title = release.title): EpkWorkHighlight => ({
  id: release.id,
  year: releaseYear(release.meta.released),
  title,
});

export const resolveEpkContent = (manifest: EpkManifest, locale: Locale = DEFAULT_LOCALE): EpkContent => {
  return {
    photos: manifest.photos,
    shortBio: localize(bios[manifest.shortBio], locale),
    longBio: localize(bios[manifest.longBio], locale),
    quotes: manifest.pressQuoteIds.map(id => findById(pressQuotes, id)),
    liveHighlights: manifest.highlightLiveIds
      .map(id => findById(liveEvents, id))
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(event => toLiveHighlight(event, locale)),
    workHighlights: manifest.highlightWorkIds
      .map(normalizeWorkRef)
      .map(ref => ({ release: findById(allReleases, ref.id), title: ref.title }))
      .sort((a, b) => releaseYear(b.release.meta.released) - releaseYear(a.release.meta.released))
      .map(({ release, title }) => toWorkHighlight(release, title)),
    sharedStages: manifest.sharedStages,
  };
};
