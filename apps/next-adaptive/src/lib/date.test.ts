import { afterEach, describe, expect, it, vi } from 'vitest';

import { formatYearMonth, yearMonthSchema } from './date';

describe('formatYearMonth', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it.each([
    ['2023-02', 'Feb 2023'],
    ['2017-08', 'Aug 2017'],
    ['2020-12', 'Dec 2020'],
    ['2021-01', 'Jan 2021'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatYearMonth(value)).toBe(expected);
  });

  it.each(['America/Los_Angeles', 'UTC', 'Asia/Jakarta', 'Pacific/Kiritimati'])(
    'gives the same month when the machine is in %s',
    async (timeZone) => {
      vi.stubEnv('TZ', timeZone);
      // The module builds its formatter when it is imported, so import it again in this time zone
      vi.resetModules();
      const { formatYearMonth: formatInTimeZone } = await import('./date');

      expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(timeZone);
      expect(formatInTimeZone('2023-02')).toBe('Feb 2023');
    }
  );
});

describe('yearMonthSchema', () => {
  it.each(['2023-2', '2023-13', '2023-00', '23-02', '2023/02', '2023-02-01', '0023-02', '2100-01'])(
    'rejects %s',
    (value) => {
      expect(yearMonthSchema.safeParse(value).success).toBe(false);
    }
  );
});
