import { ScrambleText } from '@components/ScrambleText/ScrambleText';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

const NAME = 'Mariana Martins Menezes';
const ALT = 'I LOVE TIRAMISU';
const TICK_MS = 40;
const PHASE_TICKS = 12;
const HOLD_TICKS = 30;

function hoverTarget(): Element {
  const root = screen.getByText(NAME, { selector: '.sr-only' }).parentElement;
  return root?.querySelector('[data-scramble-display]') as Element;
}

function visibleText(): string {
  return hoverTarget().textContent ?? '';
}

function advance(ticks: number): void {
  act(() => jest.advanceTimersByTime(ticks * TICK_MS));
}

describe('ScrambleText', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders the full text for screen readers', () => {
    render(<ScrambleText text={NAME} alt={ALT} />);

    expect(
      screen.getByText(NAME, { selector: '.sr-only' }),
    ).toBeInTheDocument();
  });

  it('decodes into the alt phrase on hover, holds, then settles back', () => {
    render(<ScrambleText text={NAME} alt={ALT} />);

    fireEvent.mouseEnter(hoverTarget());
    advance(PHASE_TICKS);
    expect(visibleText()).toBe(ALT);

    advance(HOLD_TICKS);
    expect(visibleText()).toBe(ALT);

    advance(PHASE_TICKS + 1);
    expect(visibleText()).toBe(NAME);
  });

  it('ignores a second hover while scrambling', () => {
    render(<ScrambleText text={NAME} alt={ALT} />);

    fireEvent.mouseEnter(hoverTarget());
    advance(PHASE_TICKS);
    expect(visibleText()).toBe(ALT);

    // A restart would scramble the phrase again; each frame is a new node
    fireEvent.mouseEnter(hoverTarget());
    advance(1);
    expect(visibleText()).toBe(ALT);

    advance(PHASE_TICKS + HOLD_TICKS + 1);
    expect(visibleText()).toBe(NAME);
  });

  it('does not scramble when the user prefers reduced motion', () => {
    jest.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      addListener: jest.fn(),
      removeListener: jest.fn(),
      dispatchEvent: jest.fn(() => true),
    }));

    render(<ScrambleText text={NAME} alt={ALT} />);
    fireEvent.mouseEnter(hoverTarget());
    advance(PHASE_TICKS * 2 + HOLD_TICKS + 1);

    expect(visibleText()).toBe(NAME);
  });
});
