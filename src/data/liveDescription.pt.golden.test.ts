import { describe, expect, it } from 'vitest';

import { buildEventDescription } from '@/utils/liveDescription';

import { liveEvents } from './live';

describe('buildEventDescription (pt golden)', () => {
  it('derives the signed-off Portuguese description for every event', () => {
    const descriptions = Object.fromEntries(
      liveEvents.map(event => [event.id, buildEventDescription(event, 'pt')]),
    );

    expect(descriptions).toMatchSnapshot();
  });
});
