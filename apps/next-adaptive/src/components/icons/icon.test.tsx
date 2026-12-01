import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Icon } from './icon';
import { githubFill } from './paths';

describe('Icon', () => {
  it('is hidden from assistive technology when it has no title', () => {
    const { container } = render(<Icon path={githubFill} />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('is announced by its title when it has one', () => {
    render(<Icon path={githubFill} title="GitHub" />);

    expect(screen.getByRole('img', { name: 'GitHub' })).toBeInTheDocument();
  });

  it('keeps the 24 pixel attributes next to a size class', () => {
    const { container } = render(<Icon path={githubFill} className="size-10" />);

    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '24');
    expect(svg).toHaveAttribute('height', '24');
    expect(svg).toHaveClass('size-10', 'shrink-0');
  });
});
