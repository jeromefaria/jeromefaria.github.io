import type { Ref } from 'vue';
import { onBeforeUnmount, onMounted, readonly, ref } from 'vue';

export interface FullscreenControls {
  isSupported: Readonly<Ref<boolean>>;
  isFullscreen: Readonly<Ref<boolean>>;
  toggle: () => Promise<void>;
}

export const useFullscreen = (target?: Ref<HTMLElement | null>): FullscreenControls => {
  const isSupported = ref(false);
  const isFullscreen = ref(false);

  const sync = (): void => {
    isFullscreen.value = document.fullscreenElement !== null;
  };

  const toggle = async (): Promise<void> => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      await (target?.value ?? document.documentElement).requestFullscreen();
    } catch {
      sync();
    }
  };

  onMounted(() => {
    isSupported.value = document.fullscreenEnabled;
    document.addEventListener('fullscreenchange', sync);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('fullscreenchange', sync);
  });

  return { isSupported: readonly(isSupported), isFullscreen: readonly(isFullscreen), toggle };
};
