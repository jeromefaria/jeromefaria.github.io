import type { ComputedRef } from 'vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const RANDOM_SEED_CEILING = 1000;

export const useCosmosSeed = (): ComputedRef<number> => {
  const route = useRoute();
  const randomSeed = Math.floor(Math.random() * RANDOM_SEED_CEILING) + 1;
  return computed(() => {
    const raw = route.query['seed'];
    const value = typeof raw === 'string' ? Number.parseInt(raw, 10) : Number.NaN;
    return Number.isInteger(value) && value >= 0 ? value : randomSeed;
  });
};
