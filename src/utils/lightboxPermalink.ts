import type { LightboxItem } from '@/types/lightbox';

export type LightboxMediaKind = 'photo' | 'poster' | 'video';

export interface LightboxSource {
  id: string;
  kind: LightboxMediaKind;
}

export interface LightboxRequest {
  items: LightboxItem[];
  index: number;
  source: LightboxSource;
}

export interface ParsedMediaFragment extends LightboxSource {
  index: number;
}

const MEDIA_KINDS: readonly LightboxMediaKind[] = ['photo', 'poster', 'video'];

const isMediaKind = (value: string): value is LightboxMediaKind =>
  (MEDIA_KINDS as readonly string[]).includes(value);

const FRAGMENT = /^(.+)\/([^/]+)\/(\d+)$/;

export const mediaFragment = (source: LightboxSource, index: number): string =>
  `${source.id}/${source.kind}/${index + 1}`;

export const parseMediaFragment = (fragment: string): ParsedMediaFragment | null => {
  const match = FRAGMENT.exec(fragment);
  if (!match) return null;

  const [, id, kind, rawIndex] = match;
  if (!id || !kind || !rawIndex || !isMediaKind(kind)) return null;

  const index = Number(rawIndex) - 1;
  if (index < 0) return null;

  return { id, kind, index };
};

export const baseFragment = (fragment: string): string =>
  parseMediaFragment(fragment)?.id ?? fragment;
