import { z } from 'zod';

import { yearMonthSchema } from '~/lib/date';
import { testIdNameSchema } from '~/lib/test-id';

export const experienceSchema = z
  .object({
    /** Used in `data-testid`s */
    id: testIdNameSchema,
    /** What the timeline card says */
    title: z.string().min(1),
    organization: z.string().min(1).nullable(),
    start: yearMonthSchema,
    /** `null` while it is still going on */
    end: yearMonthSchema.nullable(),
  })
  .refine((item) => item.end === null || item.end >= item.start, {
    message: 'An experience cannot end before it starts',
  });
export type Experience = z.infer<typeof experienceSchema>;

/** The timeline as a whole: newest first, and exactly one position still going on, at the top. */
export const timelineSchema = experienceSchema
  .array()
  .min(1)
  .refine(
    (items) =>
      items.every((item, index) => index === 0 || item.start <= (items[index - 1]?.start ?? '')),
    {
      message: 'List the timeline newest first',
    }
  )
  .refine(
    (items) => items.filter((item) => item.end === null).length === 1 && items[0]?.end === null,
    {
      message: 'Exactly one experience, the first, must be the current one (end: null)',
    }
  );

/**
 * Career timeline, newest first. Titles, employers and months follow the LinkedIn profile
 * (linkedin.com/in/williamtobing); keep the two in step.
 */
export const experiences = timelineSchema.parse([
  {
    id: 'Amoda',
    title: 'Frontend Engineer at AMODA',
    organization: 'AMODA',
    start: '2023-09',
    end: null,
  },
  {
    id: 'JuraganMaterial',
    title: 'Frontend Engineer at Juragan Material',
    organization: 'Juragan Material',
    start: '2023-02',
    end: '2023-08',
  },
  {
    id: 'Pintap',
    title: 'Frontend Engineer at Pintap',
    organization: 'Pintap',
    start: '2022-02',
    end: '2023-02',
  },
  {
    id: 'XlAxiata',
    title: 'Web Developer at XL Axiata',
    organization: 'XL Axiata',
    start: '2021-03',
    end: '2022-02',
  },
  {
    id: 'Wedocation',
    title: 'Freelance Frontend Engineer at Wedocation',
    organization: 'Wedocation',
    start: '2020-11',
    end: '2021-03',
  },
  {
    id: 'Progate',
    title: 'Frontend Mentor at Progate',
    organization: 'Progate',
    start: '2020-09',
    end: '2020-11',
  },
  {
    id: 'Diskominfo',
    title: 'Web Developer at Dinas Komunikasi dan Informatika',
    organization: 'Dinas Komunikasi dan Informatika',
    start: '2020-06',
    end: '2020-08',
  },
  {
    id: 'SuperIndo',
    title: 'Software Developer Intern at Super Indo',
    organization: 'Super Indo',
    start: '2019-06',
    end: '2019-08',
  },
  {
    id: 'College',
    title: 'College',
    organization: null,
    start: '2017-08',
    end: '2020-08',
  },
]);
