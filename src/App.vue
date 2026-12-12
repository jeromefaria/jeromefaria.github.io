<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed, defineAsyncComponent, nextTick, onMounted } from 'vue';
import { RouterView } from 'vue-router';

import SiteFooter from '@/components/SiteFooter.vue';
import SiteHeader from '@/components/SiteHeader.vue';
import { audioPlayerEnabled, initFeatureFlags } from '@/composables/useFeatureFlags';
import { useKonamiCode } from '@/composables/useKonamiCode';
import { helpMounted, helpOpen, paletteMounted, paletteOpen, useOverlayHotkeys } from '@/composables/useOverlays';
import { usePageLifecycle } from '@/composables/usePageLifecycle';
import { usePlayer } from '@/composables/usePlayer';
import { usePlayerHotkeys } from '@/composables/usePlayerHotkeys';
import { initTheme, refreshTheme } from '@/composables/useTheme';
import { useTransitionRecovery } from '@/composables/useTransitionRecovery';
import { criticalStyles } from '@/criticalStyles';
import { useT } from '@/i18n/useT';

const CommandPalette = defineAsyncComponent(() => import('@/components/CommandPalette.vue'));
const KeyboardHelp = defineAsyncComponent(() => import('@/components/KeyboardHelp.vue'));
const PlayerBar = defineAsyncComponent(() => import('@/components/PlayerBar.vue'));
const PlayerScreen = defineAsyncComponent(() => import('@/components/PlayerScreen.vue'));

// eslint-disable-next-line local/no-comments -- security + head-sort footgun
// These three tags live here, not in index.html, each with an explicit tagPriority because unhead 3's capo sort otherwise reorders them in breaking ways (a static index.html tag can't carry a priority). The CSP meta is the only lever GitHub Pages gives (script-src needs 'unsafe-inline' for the pre-paint theme script); unhead would demote <meta http-equiv> below the async module script, weakening it. The critical <style> must precede the bundle stylesheet so the bundle wins the cascade and the above-fold layout paints inline (no CLS). The inter-400 preload must not be demoted: without an early font fetch the fallback paints first and text-heavy pages reflow when Inter swaps in (a real CLS regression, seen on /about). Keys stop unhead re-appending client-side duplicates after the bundle.
useHead({
  meta: [{
    'http-equiv': 'content-security-policy',
    content: "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; media-src 'self' https:; connect-src 'self' https://contact.jeromefaria.workers.dev https://challenges.cloudflare.com; frame-src https://bandcamp.com https://challenges.cloudflare.com https://www.youtube-nocookie.com https://player.vimeo.com; object-src 'none'; base-uri 'self'; form-action 'self'",
    tagPriority: 'critical',
  }],
  link: [{ rel: 'preload', href: '/fonts/inter-400.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', tagPriority: 'critical', key: 'preload-inter-400' }],
  style: [{ innerHTML: criticalStyles, tagPriority: 'critical', key: 'critical-css' }],
});

const { expanded: playerExpanded } = usePlayer();

const overlayActive = computed(() => paletteOpen.value || helpOpen.value || playerExpanded.value);

useOverlayHotkeys();
usePlayerHotkeys();
useKonamiCode();

usePageLifecycle({ onResume: refreshTheme });

const routeKey = useTransitionRecovery();

const t = useT();

const addNewTabCue = (link: HTMLAnchorElement) => {
  if (link.hasAttribute('aria-label') || link.querySelector('.visually-hidden')) return;

  const cue = document.createElement('span');
  cue.className = 'visually-hidden';
  cue.textContent = ` ${t('common.newTabCue')}`;
  link.appendChild(cue);
};

const processExternalLinks = () => {
  const main = document.querySelector('main');
  if (!main) return;

  const links = main.querySelectorAll<HTMLAnchorElement>('a[href^="http"]');
  links.forEach(link => {
    if (link.hostname === window.location.hostname) return;

    if (!link.hasAttribute('target')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }

    addNewTabCue(link);
  });
};

const handleContentResolved = () => {
  void nextTick(() => processExternalLinks());
};

onMounted(() => {
  initTheme();
  initFeatureFlags();
  processExternalLinks();
});
</script>

<template>
  <a
    href="#main-content"
    class="skip-link"
  >{{ t('common.skipToMain') }}</a>
  <div
    class="site"
    :inert="overlayActive"
  >
    <SiteHeader />
    <main
      id="main-content"
      tabindex="-1"
    >
      <RouterView
        :key="routeKey"
        v-slot="{ Component }"
      >
        <Transition
          name="page"
          mode="out-in"
        >
          <Suspense @resolve="handleContentResolved">
            <component :is="Component" />
            <template #fallback>
              <div
                class="page-loading"
                :aria-label="t('common.loadingPage')"
              >
                <span class="page-loading__dot" />
                <span class="page-loading__dot" />
                <span class="page-loading__dot" />
              </div>
            </template>
          </Suspense>
        </Transition>
      </RouterView>
    </main>
    <SiteFooter />
  </div>
  <CommandPalette v-if="paletteMounted" />
  <KeyboardHelp v-if="helpMounted" />
  <PlayerBar v-if="audioPlayerEnabled" />
  <Transition name="player-slide">
    <PlayerScreen v-if="audioPlayerEnabled && playerExpanded" />
  </Transition>
</template>
