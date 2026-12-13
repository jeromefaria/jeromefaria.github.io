import { describe, expect, it } from 'vitest';

import { buildEventDescription } from '@/utils/liveDescription';

import { liveEvents } from './live';

describe('buildEventDescription (golden)', () => {
  it('derives the signed-off description for every event', () => {
    const descriptions = Object.fromEntries(
      liveEvents.map(event => [event.id, buildEventDescription(event)]),
    );

    expect(descriptions).toMatchSnapshot();
  });
});
