import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

import { Scene } from './Scene';

const STEPS = ['First.', 'Second.', 'Third.'];

function renderScene(): ReturnType<typeof render> {
  return render(
    <Scene caption="A story." steps={STEPS}>
      {(step) => <p>Drawing {step}</p>}
    </Scene>,
  );
}

describe('Scene', () => {
  it('renders finished, so the page reads whole without motion', () => {
    renderScene();

    expect(screen.getByText('Drawing 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3 of 3: Third.')).toBeInTheDocument();
  });

  it('moves by hand, in both directions, around the ends', () => {
    renderScene();

    fireEvent.click(screen.getByRole('button', { name: 'Next step' }));
    expect(screen.getByText('Drawing 0')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Previous step' }));
    expect(screen.getByText('Drawing 2')).toBeInTheDocument();
  });

  it('should have no accessibility violations', async () => {
    const { container } = renderScene();
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('with an observer', () => {
    let show: (isIntersecting: boolean) => void;

    beforeEach(() => {
      jest.useFakeTimers();
      window.IntersectionObserver = class {
        constructor(callback: IntersectionObserverCallback) {
          show = (isIntersecting): void =>
            callback(
              [{ isIntersecting } as IntersectionObserverEntry],
              this as unknown as IntersectionObserver,
            );
        }
        observe = jest.fn();
        disconnect = jest.fn();
      } as unknown as typeof IntersectionObserver;
    });

    afterEach(() => {
      jest.useRealTimers();
      Reflect.deleteProperty(window, 'IntersectionObserver');
    });

    it('waits at the first step until it is on screen, then plays', () => {
      renderScene();
      act(() => show(false));
      expect(screen.getByText('Drawing 0')).toBeInTheDocument();
      act(() => jest.advanceTimersByTime(10_000));
      expect(screen.getByText('Drawing 0')).toBeInTheDocument();

      act(() => show(true));
      act(() => jest.advanceTimersByTime(3200));
      expect(screen.getByText('Drawing 1')).toBeInTheDocument();
    });

    it('stops when paused', () => {
      renderScene();
      act(() => show(true));
      fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
      act(() => jest.advanceTimersByTime(10_000));

      expect(screen.getByText('Drawing 0')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
    });
  });
});
