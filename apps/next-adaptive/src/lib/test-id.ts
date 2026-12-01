import { z } from 'zod';

/**
 * The name part of a `data-testid`, as in `lnk<Name>_<Page>`: PascalCase letters and digits.
 * Content that feeds a test id carries one of these, so ids never depend on display text.
 */
export const testIdNameSchema = z
  .string()
  .regex(/^[A-Z][A-Za-z0-9]*$/, 'Expected a PascalCase name without spaces or punctuation');
