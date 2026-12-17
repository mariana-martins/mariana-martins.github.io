import { describe, expect, it } from '@jest/globals';

import { routes } from '@/routes';

import { projects } from './projects';

describe('projects', () => {
  it('shows four, with the design system first, where the card has the badge', () => {
    expect(projects.map((project) => project.id)).toEqual([
      'design-system',
      'working-with-ai-agents',
      'fit-my-space',
      'accessibility-code-reviewer',
    ]);
  });

  it('keeps every description short enough for a card', () => {
    for (const { description } of projects) {
      expect(description.length).toBeLessThanOrEqual(180);
    }
  });

  it('links case studies only to pages that exist', () => {
    const paths = routes.map((route) => route.path);
    for (const { caseStudyPath } of projects) {
      if (caseStudyPath !== undefined) {
        expect(paths).toContain(caseStudyPath);
      }
    }
  });
});
