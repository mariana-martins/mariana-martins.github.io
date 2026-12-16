import { PATHS } from '@/constants';
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'design-system',
    title: 'Nook UI Design System',
    description:
      'The design system behind Fit My Space. AI agents do much of the build, inside rules I wrote, and each change is reviewed before it is committed. Three tiers of tokens are generated with Style Dictionary, and 33 components on Radix Primitives are documented in Storybook with 22 patterns from the app. Accessibility is enforced by the types, and by contrast and axe checks in CI. Agents use it too: a generated manifest and an llms.txt index tell them what exists, and I test the docs by asking a fresh agent to build from them.',
    technologies: [
      'React',
      'TypeScript',
      'CSS Modules',
      'Radix Primitives',
      'Style Dictionary',
      'Storybook',
      'Figma MCP',
      'Claude Code',
      'Vitest',
      'Playwright',
      'Axe',
    ],
    githubUrl: 'https://github.com/mariana-martins/FitMySpace',
    storybookUrl:
      'https://mariana-martins.github.io/FitMySpace/?path=/story/design-system-introduction--welcome',
    caseStudyPath: PATHS.designSystem,
  },
  {
    id: 'fit-my-space',
    title: 'Fit My Space',
    description:
      'A search engine for home organisation products: find organisers by room and store, in a sample catalogue with product images generated on my own machine. Built on the Next.js App Router, it moved onto its design system one component at a time, following a Markdown plan with Claude Code and local models.',
    summary:
      'A search engine for home organisation products, moved onto its design system from a written plan, with Claude Code and local AI models.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Claude Code',
      'React',
      'CSS Modules',
      'TanStack Query',
      'Zod',
      'MSW',
      'Playwright',
      'MLX-Serve',
    ],
    githubUrl: 'https://github.com/mariana-martins/FitMySpace',
    appUrl: 'https://fitmyspace.vercel.app/',
    caseStudyPath: PATHS.fitMySpace,
  },
  {
    id: 'accessibility-code-reviewer',
    title: 'Accessibility Code Reviewer',
    description:
      'An accessibility reviewer for React components and HTML snippets, with an agentic interface. Paste a component and the model proposes a review plan, one WCAG 2.2 AA criterion per step. Remove the steps you do not need, and the review streams in step by step as AG-UI events. Every failure ends in its own state, and text already received stays on screen. Next: the designed interface, stopping a review midway, the model flagging where it is uncertain, and screen reader announcements. Work in progress.',
    summary:
      'An agentic accessibility reviewer: it proposes a review plan you can trim, then streams the review step by step as AG-UI events. Next: screen reader support. Work in progress.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'AG-UI',
      'Vitest',
      'Playwright',
      'axe-core',
    ],
    githubUrl: 'https://github.com/mariana-martins/a11y-review-agent',
  },
];
