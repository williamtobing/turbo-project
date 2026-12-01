import { z } from 'zod';

/** A calendar month written as `YYYY-MM`, from 1900 to 2099. Zod is the source of truth for the type. */
export const yearMonthSchema = z
  .string()
  .regex(/^(19|20)\d{2}-(0[1-9]|1[0-2])$/, 'Expected a month written as YYYY-MM');
export type YearMonth = z.infer<typeof yearMonthSchema>;

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Pure function: `2023-02` becomes `Feb 2023`.
 * The month is built and formatted in UTC, so the result is the same in every time zone
 * (`new Date('2023-02')` formatted in local time shows January west of UTC).
 */
export const formatYearMonth = (value: YearMonth): string => {
  const [year, month] = yearMonthSchema.parse(value).split('-').map(Number);
  return monthFormatter.format(new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, 1)));
};
