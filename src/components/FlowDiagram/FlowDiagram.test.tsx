import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { designSystem } from '@/data/pages/designSystem';
import type { Flow } from '@/types';

import { FlowDiagram } from './FlowDiagram';
import { connectorPath, nodeCentre } from './flowGeometry';

const flow: Flow = {
  caption: 'How it flows.',
  stages: [
    {
      id: 'start',
      label: 'Start',
      step: 'It starts.',
      nodes: [
        { id: 'a', icon: 'design', title: 'Spec', detail: 'In Markdown' },
      ],
    },
    {
      id: 'end',
      label: 'End',
      step: 'It ends.',
      nodes: [
        {
          id: 'b',
          icon: 'component',
          title: 'App',
          detail: 'Live',
          from: ['a'],
        },
        { id: 'c', icon: 'docs', title: 'Docs', detail: 'Too', from: ['a'] },
      ],
    },
  ],
};

describe('FlowDiagram', () => {
  it('reads as text, in order, without the drawing', () => {
    render(<FlowDiagram flow={flow} />);

    const figure = screen.getByRole('figure');
    expect(figure.lastElementChild).toHaveTextContent('How it flows.');
    const [stages] = within(figure).getAllByRole('list');
    expect(stages.tagName).toBe('OL');
    expect(
      within(figure)
        .getAllByText(/^(Start|Spec|End|App|Docs)$/)
        .map((element) => element.textContent),
    ).toEqual(['Start', 'Spec', 'End', 'App', 'Docs']);
    for (const svg of figure.querySelectorAll('svg')) {
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    }
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<FlowDiagram flow={flow} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('connects every design system node to one in the stage before', () => {
    const { stages } = designSystem.workflow.flow;
    stages.slice(1).forEach((stage, index) => {
      const previous = stages[index].nodes.map((node) => node.id);
      for (const node of stage.nodes) {
        expect(node.from?.length).toBeGreaterThan(0);
        expect(previous).toEqual(expect.arrayContaining(node.from ?? []));
      }
    });
  });
});

describe('FlowDiagram while it plays', () => {
  afterEach(() => {
    jest.useRealTimers();
    Reflect.deleteProperty(window, 'IntersectionObserver');
  });

  it('draws one line at a time, and starts with none', () => {
    jest.useFakeTimers();
    window.IntersectionObserver = class {
      constructor(callback: IntersectionObserverCallback) {
        this.observe = (): void =>
          callback(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
          );
      }
      observe: () => void;
      disconnect = jest.fn();
    } as unknown as typeof IntersectionObserver;

    const { container } = render(
      <FlowDiagram flow={designSystem.workflow.flow} />,
    );
    const drawn = (): number =>
      container.querySelectorAll('[data-drawn="true"]').length;
    const all = container.querySelectorAll('[data-drawn]').length;
    expect(drawn()).toBe(all);

    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    const counts = [drawn()];
    while (screen.queryByRole('button', { name: 'Pause' })) {
      act(() => jest.advanceTimersByTime(50));
      if (drawn() !== counts[counts.length - 1]) {
        counts.push(drawn());
      }
    }
    expect(counts).toEqual(Array.from({ length: all + 1 }, (_, i) => i));
  });
});

describe('flowGeometry', () => {
  it('centres one node, and spreads two around the middle', () => {
    expect(nodeCentre(0, 1)).toBe(160);
    expect(nodeCentre(0, 2) + nodeCentre(1, 2)).toBe(320);
  });

  it('draws from the left edge to the right edge', () => {
    expect(connectorPath(10, 90)).toMatch(/^M0 10C.* 40 90$/);
  });
});
