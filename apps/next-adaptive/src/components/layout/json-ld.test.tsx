import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { JsonLd } from './json-ld';

describe('JsonLd', () => {
  it('writes the data as JSON inside an ld+json script', () => {
    const data = { '@type': 'Person', name: 'Ada' };

    const { container } = render(<JsonLd data={data} />);

    const script = container.querySelector('script');
    expect(script).toHaveAttribute('type', 'application/ld+json');
    expect(JSON.parse(script?.innerHTML ?? '')).toEqual(data);
  });

  it('escapes "<", so a value cannot close the script tag', () => {
    const data = { name: '</script><script>alert(1)</script>' };

    const { container } = render(<JsonLd data={data} />);

    const html = container.querySelector('script')?.innerHTML ?? '';
    expect(html).not.toContain('<');
    expect(JSON.parse(html)).toEqual(data);
  });
});
