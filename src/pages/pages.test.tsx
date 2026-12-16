import type React from 'react';

import { describe, expect, it } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { ThemeProvider } from '@/contexts/ThemeContext';
import { designSystem } from '@/data/pages/designSystem';
import { fitMySpace } from '@/data/pages/fitMySpace';

import DesignSystemPage from './DesignSystemPage';
import FitMySpacePage from './FitMySpacePage';
import NotFoundPage from './NotFoundPage';
import SiteBuildPage from './SiteBuildPage';

const pages = [
  {
    name: 'Design system case study',
    Page: DesignSystemPage,
    h1: 'Nook UI Design System',
  },
  { name: 'Fit My Space case study', Page: FitMySpacePage, h1: 'Fit My Space' },
  {
    name: 'How this site was built',
    Page: SiteBuildPage,
    h1: 'How this site was built',
  },
];

describe.each(pages)('$name', ({ Page, h1 }) => {
  function renderPage(): ReturnType<typeof render> {
    return render(
      <ThemeProvider>
        <Page />
      </ThemeProvider>,
    );
  }

  it('has one h1 and section headings below it', () => {
    renderPage();

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(h1);
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(
      2,
    );
  });

  it('has banner, main and footer landmarks, and a way home', () => {
    renderPage();

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    const banner = screen.getByRole('banner');
    expect(
      within(banner).getByRole('link', {
        name: /Mariana Martins Menezes\s*, home/,
      }),
    ).toHaveAttribute('href', '/');
    expect(
      screen.getByRole('link', { name: 'Skip to content' }),
    ).toHaveAttribute('href', '#main-content');
  });

  it('shows where the page sits with a breadcrumb', () => {
    renderPage();

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    const items = within(breadcrumb).getAllByRole('listitem');
    expect(
      within(items[0]).getByRole('link', { name: 'Home' }),
    ).toHaveAttribute('href', '/');
    const current = items[items.length - 1];
    expect(within(current).queryByRole('link')).toBeNull();
    expect(within(current).getByText(h1)).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('says when a link opens a new tab', () => {
    renderPage();

    for (const link of screen.getAllByRole('link')) {
      if (link.getAttribute('target') === '_blank') {
        expect(link).toHaveAccessibleName(/opens in a new tab/);
      }
    }
  });

  it('should have no accessibility violations', async () => {
    const { container } = renderPage();
    expect(await axe(container)).toHaveNoViolations();
  });
});

function renderCaseStudy(Page: React.ComponentType): void {
  render(
    <ThemeProvider>
      <Page />
    </ThemeProvider>,
  );
}

function sectionNamed(name: string): HTMLElement {
  return screen.getByRole('region', { name });
}

describe.each([
  { name: 'Design system', Page: DesignSystemPage },
  { name: 'Fit My Space', Page: FitMySpacePage },
])('$name case study header', ({ Page }) => {
  it('prints the date as day, month and year, with a machine-readable copy', () => {
    renderCaseStudy(Page);

    const date = screen.getByText(/^\d{1,2} [A-Z][a-z]+ \d{4}$/);
    expect(date.tagName).toBe('TIME');
    expect(date).toHaveAttribute(
      'dateTime',
      expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
    );
  });

  it('says the project is still in progress', () => {
    renderCaseStudy(Page);

    expect(screen.getByText('Work in progress.')).toBeInTheDocument();
  });
});

describe('Design system case study', () => {
  it('opens the live Storybook in a new tab', () => {
    renderCaseStudy(DesignSystemPage);

    const link = screen.getByRole('link', {
      name: 'Explore the live Storybook (opens in a new tab)',
    });
    expect(link).toHaveAttribute(
      'href',
      expect.stringContaining('mariana-martins.github.io/FitMySpace/'),
    );
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('walks a token through all three tiers in order', () => {
    renderCaseStudy(DesignSystemPage);

    const figure = screen.getByText(/How one colour reaches/).closest('figure');
    expect(figure).not.toBeNull();
    const steps = within(figure as HTMLElement)
      .getAllByRole('listitem')
      .map((item) => item.textContent);
    expect(steps).toHaveLength(4);
    expect(steps[0]).toContain('colour.sage.700');
    expect(steps[0]).toContain('#335f3f');
    expect(steps[2]).toContain(
      'component.button.primary.fill.background.default',
    );
  });

  it.each([
    ['Rules the pipeline enforces', 4],
    ['Decisions written down', 4],
    ['6 steps I would take starting a design system today', 6],
  ])('gives each item of “%s” its own heading', (name, count) => {
    renderCaseStudy(DesignSystemPage);

    expect(
      within(sectionNamed(name)).getAllByRole('heading', { level: 3 }),
    ).toHaveLength(count);
  });

  it('marks agent readiness as a day 1 step, with what it takes', () => {
    renderCaseStudy(DesignSystemPage);

    const step = screen
      .getByRole('heading', { name: 'Make it readable for agents' })
      .closest('li') as HTMLElement;
    expect(within(step).getByText('Day 1')).toBeInTheDocument();
    expect(within(step).getAllByRole('listitem')).toHaveLength(6);
  });
});

describe('Case study scenes', () => {
  it('reads the decision map as a table, and points each step at a real rule', () => {
    renderCaseStudy(DesignSystemPage);

    const table = screen.getByRole('table', { name: 'Decision map' });
    const { rules, steps } = designSystem.agents.map;
    expect(within(table).getAllByRole('rowheader')).toHaveLength(rules.length);
    for (const { rule } of steps) {
      if (rule !== undefined) {
        expect(rules.map(({ id }) => id)).toContain(rule);
      }
    }
  });

  it('lists the plan and every model beside the sketched app', () => {
    renderCaseStudy(FitMySpacePage);

    const { models, steps } = fitMySpace.workflow.scene;
    const figure = screen
      .getByRole('heading', { name: 'From plan to live' })
      .closest('figure') as HTMLElement;
    for (const { name } of models) {
      expect(within(figure).getByText(name)).toBeInTheDocument();
    }
    for (const { task } of steps) {
      if (task !== undefined) {
        expect(within(figure).getByText(task)).toBeInTheDocument();
      }
    }
  });
});

describe('Fit My Space case study', () => {
  it('opens the live app in a new tab', () => {
    renderCaseStudy(FitMySpacePage);

    const link = screen.getByRole('link', {
      name: 'Try the app (opens in a new tab)',
    });
    expect(link).toHaveAttribute('href', 'https://fitmyspace.vercel.app/');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('links to the design system case study in the same tab', () => {
    renderCaseStudy(FitMySpacePage);

    const link = screen.getByRole('link', {
      name: 'Read the design system case study',
    });
    expect(link).toHaveAttribute('href', '/projects/design-system/');
    expect(link).not.toHaveAttribute('target');
  });

  it('says nothing is for sale and shows the home page', () => {
    renderCaseStudy(FitMySpacePage);

    expect(
      screen.getByRole('heading', {
        name: 'A catalogue with nothing for sale',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /^The Fit My Space home page/ }),
    ).toBeInTheDocument();
  });

  it('names every local model', () => {
    renderCaseStudy(FitMySpacePage);

    const table = screen.getByRole('table', {
      name: 'The models on MLX-Serve',
    });
    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((header) => header.textContent),
    ).toEqual([
      'Qwen3.8-27B, 8-bit',
      'Swift-1.5-Qwen3.8-27B, 8-bit',
      'Qwen4-35B-A3B',
      'FLUX.2 [klein] 4B, 4-bit',
    ]);
  });
});

describe('Not found page', () => {
  function renderNotFound(): ReturnType<typeof render> {
    return render(
      <ThemeProvider>
        <NotFoundPage />
      </ThemeProvider>,
    );
  }

  it('names the problem and offers a way back', () => {
    renderNotFound();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Go to the home page' }),
    ).toHaveAttribute('href', '/');
    expect(
      screen.getByRole('link', { name: 'See the projects' }),
    ).toHaveAttribute('href', '/#projects-heading');
  });

  it('should have no accessibility violations', async () => {
    const { container } = renderNotFound();
    expect(await axe(container)).toHaveNoViolations();
  });
});
