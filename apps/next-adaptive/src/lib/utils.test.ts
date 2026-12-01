import { describe, expect, it } from 'vitest';

import { cn } from './utils';

describe('cn', () => {
  it('joins truthy classes and drops falsy ones', () => {
    expect(cn('flex', false, undefined, 'gap-2')).toBe('flex gap-2');
  });

  it('lets a later class win over an earlier one of the same kind', () => {
    expect(cn('bg-portage', 'bg-chalky')).toBe('bg-chalky');
    expect(cn('rounded-sm', 'rounded-lg')).toBe('rounded-lg');
  });

  it('treats the neu shadows as sizes: they replace each other and keep a shadow colour', () => {
    expect(cn('shadow-neu-4', 'shadow-neu-6')).toBe('shadow-neu-6');
    expect(cn('shadow-neu-4', 'shadow-chalky')).toBe('shadow-neu-4 shadow-chalky');
  });
});
