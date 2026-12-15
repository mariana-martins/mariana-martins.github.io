import { PATHS } from '@/constants';
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'fit-my-space',
    title: 'Fit My Space',
    description:
      'A search engine for home organisation products: find organisers by room and store, in a sample catalogue with AI-generated product images. Designed in Figma and built on the Next.js App Router. Every screen is built from its own design system: three tiers of tokens generated with Style Dictionary, and 33 components on Radix Primitives, documented in Storybook with 22 patterns from the app, with accessibility enforced by the types and by contrast and axe checks in CI. The app moved onto it one component at a time, then off Tailwind: every style is now a CSS Module that reads the tokens. Its docs are indexed for AI agents too.',
    technologies: [
      'React',
      'TypeScript',
      'Next.js',
      'CSS Modules',
      'TanStack Query',
      'Zod',
      'Radix Primitives',
      'Style Dictionary',
      'Storybook',
      'Jest',
      'Vitest',
      'React Testing Library',
      'MSW',
      'Playwright',
      'Axe',
    ],
    githubUrl: 'https://github.com/mariana-martins/FitMySpace',
    storybookUrl:
      'https://mariana-martins.github.io/FitMySpace/?path=/story/design-system-introduction--welcome',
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
  {
    id: 'contact-app',
    title: 'Contact App',
    description:
      'An accessible address book: add and edit contacts with real-time validation, mark favourites and filter by them, and keep everything in local storage. The layout switches from a data table on larger screens to a card list on mobile, and destructive actions confirm through a Radix AlertDialog that restores focus afterwards.',
    summary:
      'An accessible address book with favourites, live validation, and a table that turns into cards on mobile.',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Radix Primitives',
      'Vitest',
      'React Testing Library',
    ],
    githubUrl: 'https://github.com/mariana-martins/contact-app',
  },
];
