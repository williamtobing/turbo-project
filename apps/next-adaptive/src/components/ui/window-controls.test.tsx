import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { WindowControls } from './window-controls';

/** The classes of an element that fill it on hover */
const hoverFills = (element: HTMLElement) =>
  [...element.classList].filter((name) => name.startsWith('hover:bg-'));

const renderControls = () =>
  render(
    <WindowControls
      minimize={{ label: 'Minimise', testId: 'btnMinimize_Test', onClick: vi.fn() }}
      maximize={{ label: 'Maximise', testId: 'btnMaximize_Test', onClick: vi.fn() }}
      close={{ label: 'Close', testId: 'lnkClose_Test', href: '/' }}
    />
  );

describe('WindowControls', () => {
  it('fills a working box with the paper colour on hover, and the close box with the accent', () => {
    renderControls();

    expect(hoverFills(screen.getByTestId('btnMinimize_Test'))).toEqual(['hover:bg-paper']);
    expect(hoverFills(screen.getByTestId('btnMaximize_Test'))).toEqual(['hover:bg-paper']);
    expect(hoverFills(screen.getByTestId('lnkClose_Test'))).toEqual(['hover:bg-daisy-bush']);
    expect(screen.getByTestId('lnkClose_Test')).toHaveClass('hover:text-pure-white');
  });

  // Two `hover:bg-*` classes on one element do not merge: the stylesheet's order picks the winner.
  // That once turned the close box pale with a white icon when a class was renamed.
  it('never gives a box two hover fills', () => {
    renderControls();

    for (const control of [...screen.getAllByRole('button'), screen.getByRole('link')]) {
      expect(hoverFills(control)).toHaveLength(1);
    }
  });

  it('draws a box with nothing to do as decoration: faded, unnamed and without a hover', () => {
    const { container } = render(
      <WindowControls close={{ label: 'Close', testId: 'btnClose_Test', onClick: vi.fn() }} />
    );

    const decorations = [...container.querySelectorAll<HTMLElement>('span[aria-hidden]')];

    expect(decorations).toHaveLength(2);
    for (const decoration of decorations) {
      expect(decoration).toHaveClass('opacity-40');
      expect(hoverFills(decoration)).toHaveLength(0);
    }
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
});
