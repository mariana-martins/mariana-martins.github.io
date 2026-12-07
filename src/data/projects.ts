import { PATHS } from '@/constants';
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'fit-my-space',
    title: 'Fit My Space',
    description:
      'A search engine for home organisation products: find organisers across stores like IKEA and Target, filtered by room and store. Designed in Figma and built on the Next.js App Router. Its design system is in progress: three tiers of tokens generated with Style Dictionary, and 32 components on Radix Primitives, documented in Storybook with 22 patterns from the app, with accessibility enforced by the types and by contrast and axe checks in CI. The app is moving onto it one component at a time.',
    technologies: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'TanStack Query',
      'Zod',
      'Radix Primitives',
      'Style Dictionary',
      'Storybook',
      'Atomic Design',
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
    id: 'frontend-practice-abstract',
    title: 'Frontend Practice Abstract',
    description:
      'A responsive, pixel-perfect recreation of the Abstract help centre design from Frontend Practice, with a modular component architecture and a working search interface with validation, from a five-column desktop layout down to a single-column mobile one.',
    summary:
      'A pixel-perfect, responsive recreation of the Abstract help centre, with a working search.',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'Styled Components',
      'Jest',
      'React Testing Library',
      'Radix Primitives',
    ],
    githubUrl: 'https://github.com/mariana-martins/frontend-practice-abstract',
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
