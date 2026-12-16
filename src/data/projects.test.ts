import { describe, expect, it } from '@jest/globals';

import { routes } from '@/routes';

import { projects } from './projects';

describe('projects', () => {
  it('shows three, with the design system first, where the card is featured', () => {
    expect(projects.map((project) => project.id)).toEqual([
      'design-system',
      'fit-my-space',
      'accessibility-code-reviewer',
    ]);
  });

  it('gives every smaller card a summary', () => {
    for (const project of projects.slice(1)) {
      expect(project.summary).toBeTruthy();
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
