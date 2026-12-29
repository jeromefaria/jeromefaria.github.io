import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, type PropType } from 'vue';

import { IDLE_REVEAL_DELAY_MS } from '@/composables/useIdleReveal';

const COSMOS_TRACK = { key: 'BRQN010/01-cosmos.m4a', title: 'Cosmos', duration: 1847 };
const OTHER_TRACK = { key: 'x/1.m4a', title: 'One', duration: 100, artwork: '/cover.jpg' };

vi.mock('@/data/audio', async importOriginal => ({
  ...(await importOriginal<typeof import('@/data/audio')>()),
  getReleaseAudio: (releaseId: string) => (releaseId === 'cosmos' ? [COSMOS_TRACK] : []),
}));

vi.mock('@/composables/useCosmosSeed', () => ({ useCosmosSeed: () => 7 }));

type PlayerModule = typeof import('@/composables/usePlayer');

describe('PlayerImmersive', () => {
  let player: PlayerModule;
  let component: typeof import('./PlayerImmersive.vue').default;

  beforeEach(async () => {
    vi.resetModules();
    HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = vi.fn();
    HTMLMediaElement.prototype.load = vi.fn();
    player = await import('@/composables/usePlayer');
    component = (await import('./PlayerImmersive.vue')).default;
  });

  const mounted = async (): Promise<VueWrapper> => {
    const wrapper = mount(component, { attachTo: document.body });
    await flushPromises();
    return wrapper;
  };

  it('plays the visualiser behind the artwork while the Cosmos track plays', async () => {
    await player.play([COSMOS_TRACK], 0);
    const wrapper = await mounted();

    expect(wrapper.find('.player-screen__immersive-visualiser').exists()).toBe(true);
    expect(wrapper.find('.player-screen__immersive-art').exists()).toBe(true);
    expect(wrapper.classes()).toContain('player-screen__immersive--field');
  });

  it('drives the field clock from the audio time with no offset', async () => {
    await player.play([COSMOS_TRACK], 0);

    let fieldTime: (() => number) | undefined;
    mount(component, {
      attachTo: document.body,
      global: {
        stubs: {
          CosmosVisualiser: defineComponent({
            props: { timeSource: { type: Function as PropType<() => number>, required: true } },
            setup(props) {
              fieldTime = props.timeSource;
              return () => null;
            },
          }),
        },
      },
    });
    await flushPromises();

    expect(fieldTime?.()).toBe(0);
    player.seek(50);
    expect(fieldTime?.()).toBe(50);
  });

  it('auto-hides the artwork and controls once idle on the Cosmos track', async () => {
    vi.useFakeTimers();
    await player.play([COSMOS_TRACK], 0);
    const wrapper = mount(component, { attachTo: document.body });
    await flushPromises();

    expect(wrapper.classes()).not.toContain('player-screen__immersive--field-idle');

    vi.advanceTimersByTime(IDLE_REVEAL_DELAY_MS);
    await flushPromises();

    expect(wrapper.classes()).toContain('player-screen__immersive--field-idle');

    wrapper.unmount();
    vi.useRealTimers();
  });

  it('renders the static artwork for a non-Cosmos track', async () => {
    await player.play([OTHER_TRACK], 0);
    const wrapper = await mounted();

    expect(wrapper.find('.player-screen__immersive-visualiser').exists()).toBe(false);
    expect(wrapper.find('.player-screen__immersive-art').exists()).toBe(true);
  });

  it('emits exit when the close button is pressed', async () => {
    await player.play([OTHER_TRACK], 0);
    const wrapper = await mounted();

    await wrapper.find('.player-screen__immersive-close').trigger('click');

    expect(wrapper.emitted('exit')).toBeTruthy();
  });
});
