import type React from 'react';

import { describe, expect, it } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { ThemeProvider } from '@/contexts/ThemeContext';
import { designSystem } from '@/data/pages/designSystem';
import { fitMySpace } from '@/data/pages/fitMySpace';
import { workingWithAgents } from '@/data/pages/workingWithAgents';
import { routes } from '@/routes';

import DesignSystemPage from './DesignSystemPage';
import FitMySpacePage from './FitMySpacePage';
import NotFoundPage from './NotFoundPage';
import SiteBuildPage from './SiteBuildPage';
import WorkingWithAgentsPage from './WorkingWithAgentsPage';

const pages = [
  {
    name: 'Design system case study',
    Page: DesignSystemPage,
    h1: 'Nook UI Design System',
  },
  {
    name: 'AI agents case study',
    Page: WorkingWithAgentsPage,
    h1: 'Working with AI agents',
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
    ).toHaveAttribute(
      'href',
      `#${screen.getAllByRole('heading', { level: 2 })[0].id}`,
    );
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

  it('lists every section in the table of contents, in page order', () => {
    renderPage();

    const links = within(
      screen.getByRole('navigation', { name: 'On this page' }),
    ).getAllByRole('link', { hidden: true });
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(links.map((link) => link.textContent)).toEqual(
      headings.map((heading) => heading.textContent),
    );
    links.forEach((link, index) => {
      expect(link).toHaveAttribute('href', `#${headings[index].id}`);
      // Focusable, so the keyboard carries on from the section
      expect(headings[index]).toHaveAttribute('tabindex', '-1');
    });
  });

  it('says when a link opens a new tab', () => {
    renderPage();

    for (const link of screen.getAllByRole('link')) {
      if (link.getAttribute('target') === '_blank') {
        expect(link).toHaveAccessibleName(/opens in a new tab/);
      }
    }
  });

  it('leaves no link or code markup showing in the text', () => {
    const { container } = renderPage();

    // Code samples may contain either on purpose
    container.querySelectorAll('pre').forEach((sample) => sample.remove());
    expect(container.textContent).not.toMatch(/`|\]\(/);
  });

  it('links only to pages of this site that exist', () => {
    renderPage();

    const paths = routes.map((route) => route.path);
    for (const link of screen.getAllByRole('link')) {
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('/') && !/\.\w+$/.test(href)) {
        expect(paths).toContain(href.split('#')[0]);
      } else {
        expect(href).toMatch(/^(https:\/\/|mailto:|#|\/[^/]+\.\w+$)/);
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
  { name: 'AI agents', Page: WorkingWithAgentsPage },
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
});

describe('Design system case study', () => {
  it('opens the live Storybook in a new tab', () => {
    renderCaseStudy(DesignSystemPage);

    const link = screen.getByRole('link', {
      name: 'Explore Storybook (opens in a new tab)',
    });
    expect(link).toHaveAttribute(
      'href',
      expect.stringContaining('mariana-martins.github.io/FitMySpace/'),
    );
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('hands the AI story over to its own page, in the same tab', () => {
    renderCaseStudy(DesignSystemPage);

    const link = screen.getByRole('link', {
      name: 'Read how I work with AI agents',
    });
    expect(link).toHaveAttribute('href', '/projects/working-with-ai-agents/');
    expect(link).not.toHaveAttribute('target');
  });

  it('links to Fit My Space where the text brings it up', () => {
    renderCaseStudy(DesignSystemPage);

    expect(screen.getByRole('link', { name: 'Fit My Space' })).toHaveAttribute(
      'href',
      '/projects/fit-my-space/',
    );
    expect(
      screen.getByRole('link', {
        name: 'try a search in the live app (opens in a new tab)',
      }),
    ).toHaveAttribute('href', 'https://fitmyspace.vercel.app/');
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
    ['Guardrails that catch mistakes early', 4],
    ['Five steps for starting a design system', 5],
  ])('gives each item of “%s” its own heading', (name, count) => {
    renderCaseStudy(DesignSystemPage);

    expect(
      within(sectionNamed(name)).getAllByRole('heading', { level: 3 }),
    ).toHaveLength(count);
  });

  it('serves the token tiers from the top layer down', () => {
    renderCaseStudy(DesignSystemPage);

    const slice = screen.getByRole('img', { name: /slice of cake/ });
    const layers = within(slice.closest('figure') as HTMLElement)
      .getAllByRole('listitem')
      .map((layer) => layer.textContent);
    expect(layers).toHaveLength(3);
    expect(layers[0]).toMatch(/^Tier 3: component/);
    expect(layers[2]).toMatch(/^Tier 1: primitive/);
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
  it('tells the whole joke before it plays, and names who is talking', () => {
    renderCaseStudy(DesignSystemPage);

    const figure = screen
      .getByText(/head of code review/)
      .closest('figure') as HTMLElement;
    const lines = within(figure).getAllByRole('listitem');
    expect(lines).toHaveLength(designSystem.ai.comic.lines.length);
    expect(lines[0]).toHaveTextContent(/^AI agent:/);
    expect(lines[1]).toHaveTextContent(/^Margot:/);
    for (const line of lines) {
      expect(line).not.toHaveClass('invisible');
    }
  });

  it('gives every job a name, who does it and what happens', () => {
    renderCaseStudy(WorkingWithAgentsPage);

    const table = screen.getByRole('table', {
      name: 'From the first idea to the merge',
    });
    const [header, ...jobs] = within(table).getAllByRole('row');
    expect(within(header).getAllByRole('columnheader')).toHaveLength(3);
    expect(jobs).toHaveLength(workingWithAgents.jobs.table.jobs.length);
    expect(
      within(table).getByRole('row', { name: /^Docs lookup Storybook MCP/ }),
    ).toBeInTheDocument();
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
      name: 'Meet the design system',
    });
    expect(link).toHaveAttribute('href', '/projects/design-system/');
    expect(link).not.toHaveAttribute('target');
  });

  it('says nothing is for sale and shows the home page', () => {
    renderCaseStudy(FitMySpacePage);

    expect(
      screen.getByRole('heading', {
        name: 'A working search over a sample catalogue',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /^The Fit My Space home page/ }),
    ).toBeInTheDocument();
  });

  it('links to the search it explains, part by part', () => {
    renderCaseStudy(FitMySpacePage);

    expect(
      screen.getByRole('link', {
        name: /^fitmyspace\.vercel\.app.*opens in a new tab/,
      }),
    ).toHaveAttribute(
      'href',
      'https://fitmyspace.vercel.app/?query=organizer&room=kitchen&store=5',
    );
  });

  it('compares the app before and after the migration', () => {
    renderCaseStudy(FitMySpacePage);

    const table = screen.getByRole('table', { name: 'Before and after' });
    expect(within(table).getAllByRole('columnheader')).toHaveLength(3);
    expect(within(table).getAllByRole('rowheader')).toHaveLength(
      fitMySpace.migration.outcome.rows.length,
    );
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
