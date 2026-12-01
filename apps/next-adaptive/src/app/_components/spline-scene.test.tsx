import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SplineScene } from './spline-scene';

const scene = vi.hoisted(() => ({ shouldThrow: false }));

/** Stands in for the real 3D component, which needs WebGL and the network */
vi.mock('next/dynamic', () => ({
  default: () => {
    const FakeSpline = ({ onLoad }: { onLoad: () => void }) => {
      if (scene.shouldThrow) throw new Error('Scene download failed');
      return (
        <button type="button" onClick={onLoad}>
          fake scene
        </button>
      );
    };
    return FakeSpline;
  },
}));

const stubMatchMedia = (matches: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
  );
};

describe('SplineScene', () => {
  beforeEach(() => {
    scene.shouldThrow = false;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('renders nothing on small screens or with reduced motion', () => {
    stubMatchMedia(false);

    const { container } = render(<SplineScene />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows a loading note until the scene reports that it has loaded', () => {
    stubMatchMedia(true);

    render(<SplineScene />);
    expect(screen.getByText('<Loading... />')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'fake scene' }));
    expect(screen.queryByText('<Loading... />')).not.toBeInTheDocument();
  });

  it('shows the site mark instead of crashing the page when the scene fails', () => {
    stubMatchMedia(true);
    scene.shouldThrow = true;
    // React logs the caught error; keep the test output clean
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const { container } = render(<SplineScene />);

    expect(screen.queryByRole('button', { name: 'fake scene' })).not.toBeInTheDocument();
    expect(screen.queryByText('<Loading... />')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
