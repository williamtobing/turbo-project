import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { type Greeting } from '~/content/greetings';
import { HelloScreen } from './hello-screen';

const greetings: Greeting[] = [
  { kind: 'spoken', text: 'Hello', language: 'English', lang: 'en', dir: 'ltr' },
  { kind: 'spoken', text: 'مرحبا', language: 'Arabic', lang: 'ar', dir: 'rtl' },
  { kind: 'code', language: 'HTML', fileName: 'hello.html', code: '<h1>Hello</h1>' },
];

const stubReducedMotion = (matches: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
  );
};

/** The greeting that is showing: the others are in the page too, faded out */
const active = (container: HTMLElement) => container.querySelector('[data-active="true"]');

const advance = (milliseconds: number) => {
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });
};

describe('HelloScreen', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('starts on the first greeting, which is what the server renders', () => {
    const { container } = render(<HelloScreen greetings={greetings} page="Test" />);

    expect(active(container)).toHaveTextContent('Hello');
    expect(active(container)).toHaveTextContent('English');
    expect(container.querySelectorAll('[data-active="true"]')).toHaveLength(1);
  });

  it('moves to the next greeting by itself and starts again after the last', () => {
    const { container } = render(<HelloScreen greetings={greetings} page="Test" />);

    advance(2200);
    expect(active(container)).toHaveTextContent('مرحبا');

    advance(2200);
    expect(active(container)).toHaveTextContent('hello.html');

    // Code stays up longer than a word
    advance(2200);
    expect(active(container)).toHaveTextContent('hello.html');
    advance(2000);
    expect(active(container)).toHaveTextContent('Hello');
  });

  it('marks each spoken greeting with its language and direction', () => {
    render(<HelloScreen greetings={greetings} page="Test" />);

    const arabic = screen.getByText('مرحبا');
    expect(arabic).toHaveAttribute('lang', 'ar');
    expect(arabic).toHaveAttribute('dir', 'rtl');
  });

  it('shows a code greeting as a file in a small editor window', () => {
    render(<HelloScreen greetings={greetings} page="Test" />);

    expect(screen.getByText('hello.html')).toBeInTheDocument();
    expect(screen.getByText('<h1>Hello</h1>').tagName).toBe('CODE');
  });

  it('pauses and plays from its button', () => {
    const { container } = render(<HelloScreen greetings={greetings} page="Test" />);
    const button = screen.getByTestId('btnPauseGreetings_Test');
    expect(button).toHaveAccessibleName('Pause the greetings');

    fireEvent.click(button);
    advance(10_000);

    expect(active(container)).toHaveTextContent('Hello');
    expect(button).toHaveAccessibleName('Play the greetings');

    fireEvent.click(button);
    advance(2200);

    expect(active(container)).toHaveTextContent('مرحبا');
  });

  it('starts paused when the visitor prefers reduced motion, and still plays on request', () => {
    stubReducedMotion(true);
    const { container } = render(<HelloScreen greetings={greetings} page="Test" />);
    const button = screen.getByTestId('btnPauseGreetings_Test');

    advance(10_000);
    expect(active(container)).toHaveTextContent('Hello');
    expect(button).toHaveAccessibleName('Play the greetings');

    fireEvent.click(button);
    advance(2200);
    expect(active(container)).toHaveTextContent('مرحبا');
  });

  it('keeps the rotation out of the accessibility tree and says what it is once', () => {
    const { container } = render(<HelloScreen greetings={greetings} page="Test" />);

    expect(container.querySelector('ul')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Hello, in 3 languages.')).toBeInTheDocument();
  });
});
