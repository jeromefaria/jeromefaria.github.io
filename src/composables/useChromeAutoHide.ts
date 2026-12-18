import { onBeforeUnmount, onMounted } from 'vue';

const IDLE_DELAY_MS = 2600;
const IDLE_CLASS = 'cosmos-chrome-idle';
const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'] as const;

export const useChromeAutoHide = (): void => {
  let idleTimer = 0;

  const hide = (): void => document.body.classList.add(IDLE_CLASS);

  const reveal = (): void => {
    document.body.classList.remove(IDLE_CLASS);
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(hide, IDLE_DELAY_MS);
  };

  onMounted(() => {
    for (const event of ACTIVITY_EVENTS) window.addEventListener(event, reveal, { passive: true });
    reveal();
  });

  onBeforeUnmount(() => {
    for (const event of ACTIVITY_EVENTS) window.removeEventListener(event, reveal);
    window.clearTimeout(idleTimer);
    document.body.classList.remove(IDLE_CLASS);
  });
};
