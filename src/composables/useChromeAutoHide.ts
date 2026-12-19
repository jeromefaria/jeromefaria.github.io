import { onBeforeUnmount, ref, watch } from 'vue';

import { IDLE_REVEAL_DELAY_MS, useIdleReveal } from './useIdleReveal';

const IDLE_CLASS = 'cosmos-chrome-idle';

export const useChromeAutoHide = (): void => {
  const { isIdle } = useIdleReveal(IDLE_REVEAL_DELAY_MS, ref(true));

  watch(isIdle, idle => document.body.classList.toggle(IDLE_CLASS, idle), { flush: 'sync' });

  onBeforeUnmount(() => document.body.classList.remove(IDLE_CLASS));
};
