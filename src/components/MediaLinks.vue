<script setup lang="ts">
import { computed } from 'vue';

import { useT } from '@/i18n/useT';
import type { LightboxItem } from '@/types';
import type { LightboxMediaKind, LightboxRequest } from '@/utils/lightboxPermalink';

const props = withDefaults(
  defineProps<{
    images: LightboxItem[];
    videos: LightboxItem[];
    imageLabel: string;
    sourceId: string;
    posters?: LightboxItem[];
    downloadUrl?: string | undefined;
    notesHref?: string | undefined;
    visualiserHref?: string | undefined;
  }>(),
  { posters: () => [], downloadUrl: undefined, notesHref: undefined, visualiserHref: undefined },
);

const emit = defineEmits<{
  'open-lightbox': [request: LightboxRequest];
}>();

const t = useT();

type MediaLink =
  | { type: 'lightbox'; label: string; items: LightboxItem[]; kind: LightboxMediaKind }
  | { type: 'download'; label: string; href: string; aria: string }
  | { type: 'notes'; label: string; href: string }
  | { type: 'visualiser'; label: string; href: string };

const links = computed<MediaLink[]>(() => {
  const collected: MediaLink[] = [];

  if (props.images.length) {
    collected.push({ type: 'lightbox', label: props.imageLabel, items: props.images, kind: 'photo' });
  }
  if (props.posters.length) {
    collected.push({ type: 'lightbox', label: t(props.posters.length === 1 ? 'media.poster' : 'media.posters'), items: props.posters, kind: 'poster' });
  }
  if (props.videos.length) {
    collected.push({ type: 'lightbox', label: t(props.videos.length === 1 ? 'media.video' : 'media.videos'), items: props.videos, kind: 'video' });
  }
  if (props.downloadUrl) {
    collected.push({ type: 'download', label: t('media.download'), href: props.downloadUrl, aria: t('media.downloadAria') });
  }
  if (props.notesHref) {
    collected.push({ type: 'notes', label: t('media.notes'), href: props.notesHref });
  }
  if (props.visualiserHref) {
    collected.push({ type: 'visualiser', label: t('media.enter'), href: props.visualiserHref });
  }

  return collected.sort((first, second) => first.label.localeCompare(second.label));
});
</script>

<template>
  <p
    v-if="links.length"
    class="media-links"
  >
    <template
      v-for="(link, index) in links"
      :key="link.label"
    >
      <span
        v-if="index > 0"
        aria-hidden="true"
      > | </span>
      <button
        v-if="link.type === 'lightbox'"
        class="link-discrete"
        :aria-label="t('media.view', { label: link.label.toLowerCase() })"
        @click="emit('open-lightbox', { items: link.items, index: 0, source: { id: sourceId, kind: link.kind } })"
      >
        {{ link.label }}
      </button>
      <a
        v-else-if="link.type === 'download'"
        class="link-discrete"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="link.aria"
      >
        {{ link.label }}
      </a>
      <RouterLink
        v-else
        class="link-discrete"
        :to="link.href"
      >
        {{ link.label }}
      </RouterLink>
    </template>
  </p>
</template>
