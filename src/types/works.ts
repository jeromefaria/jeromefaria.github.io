import type { Localizable, Localized } from '@/i18n/localized';

import type { MetaLink } from './common';
import type { Credits } from './credits';
import type { Credit, CreditRef, Video } from './media';
import type { OrgRef } from './orgs';

export type { MetaLink };

export interface Image {
  src: string;
  alt: Localizable<string>;
  photographer?: CreditRef;
}

export interface Track {
  title: string;
  artist?: Credit;
  start?: number;
}

export type Medium = 'Digital' | 'Cassette' | 'MP3' | 'CD' | 'CDr';

export interface Edition {
  label: OrgRef | MetaLink;
  catalog?: string;
}

export interface Isbn {
  value: string;
  url?: string;
}

export interface MusicMeta {
  kind: 'music';
  mediums: Medium[];
  editions: Edition[];
  released: string;
}

export interface CompilationLink extends MetaLink {
  discogsUrl?: string;
}

export interface CompilationMeta {
  kind: 'compilation';
  compilation: CompilationLink;
  collaborators?: CreditRef[];
  mediums: Medium[];
  editions: Edition[];
  released: string;
}

interface FilmCommission {
  kind: 'commission';
  work: 'Film';
  director: MetaLink;
  released: string;
}

interface TheatreCommission {
  kind: 'commission';
  work: 'Theatre';
  venue: MetaLink;
  released: string;
}

interface DvdCommission {
  kind: 'commission';
  work: 'DVD';
  publisher: Edition;
  released: string;
}

interface LiveScoreCommission {
  kind: 'commission';
  work: 'Live Score';
  released: string;
}

export type CommissionMeta = FilmCommission | TheatreCommission | DvdCommission | LiveScoreCommission;

export interface PublicationMeta {
  kind: 'publication';
  publisher: MetaLink;
  isbn?: Isbn;
  released: string;
}

export type EngineeringRole = 'mixing' | 'mastering';

export interface EngineeringMeta {
  kind: 'engineering';
  artist?: Credit;
  roles: EngineeringRole[];
  editions: Edition[];
  released: string;
}

export type ReleaseMeta = MusicMeta | CompilationMeta | CommissionMeta | PublicationMeta | EngineeringMeta;

export interface Release {
  id: string;
  title: string;
  meta: ReleaseMeta;
  bandcampId?: string;
  bandcampUrl?: string;
  soundcloudUrl?: string;
  discogsUrl?: string;
  externalUrl?: string;
  visualiserPath?: string;
  coverImage?: string;
  tracklist?: Track[];
  language?: string;
  description?: Localized<string>;
  credits?: Credits;
  contributors?: Credit[];
  images?: Image[];
  videos?: Video[];
  engineering?: EngineeringRole[];
  worksRef?: string;
}

export const hasBandcampId = (release: Release): release is Release & { bandcampId: string } =>
  Boolean(release.bandcampId);

export const hasBandcampUrl = (release: Release): release is Release & { bandcampUrl: string } =>
  Boolean(release.bandcampUrl);

export const hasExternalUrl = (release: Release): release is Release & { externalUrl: string } =>
  Boolean(release.externalUrl);

export const hasCoverImage = (release: Release): release is Release & { coverImage: string } =>
  Boolean(release.coverImage);

export const hasTracklist = (release: Release): release is Release & { tracklist: Track[] } =>
  Boolean(release.tracklist);

export const hasDescription = (release: Release): release is Release & { description: Localized<string> } =>
  Boolean(release.description);

export const hasCredits = (release: Release): release is Release & { credits: Credits } =>
  Boolean(release.credits);

export const hasImages = (release: Release): release is Release & { images: Image[] } =>
  Boolean(release.images);

export const hasVideos = (release: Release): release is Release & { videos: Video[] } =>
  Boolean(release.videos);

export interface WorksSection {
  title: Localized<string>;
  id: string;
  items: Release[];
}

export type WorksData = Record<string, WorksSection>;
