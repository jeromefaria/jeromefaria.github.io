import { onBeforeUnmount, onMounted, type Ref, ref, watch } from 'vue';

export const IDLE_REVEAL_DELAY_MS = 3000;

const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'] as const;

export const useIdleReveal = (delayMs: number, enabled: Ref<boolean>): { isIdle: Ref<boolean> } => {
  const isIdle = ref(false);

  let idleTimer = 0;

  const reveal = (): void => {
    isIdle.value = false;
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => { isIdle.value = true; }, delayMs);
  };

  const listen = (): void => {
    for (const event of ACTIVITY_EVENTS) window.addEventListener(event, reveal, { passive: true });

    reveal();
  };

  const unlisten = (): void => {
    for (const event of ACTIVITY_EVENTS) window.removeEventListener(event, reveal);

    window.clearTimeout(idleTimer);
    isIdle.value = false;
  };

  onMounted(() => { if (enabled.value) listen(); });

  watch(enabled, on => (on ? listen() : unlisten()));

  onBeforeUnmount(unlisten);

  return { isIdle };
};
