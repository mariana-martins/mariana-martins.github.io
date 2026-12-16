import { describe, expect, it } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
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

describe('flowGeometry', () => {
  it('centres one node, and spreads two around the middle', () => {
    expect(nodeCentre(0, 1)).toBe(160);
    expect(nodeCentre(0, 2) + nodeCentre(1, 2)).toBe(320);
  });

  it('draws from the left edge to the right edge', () => {
    expect(connectorPath(10, 90)).toMatch(/^M0 10C.* 40 90$/);
  });
});
