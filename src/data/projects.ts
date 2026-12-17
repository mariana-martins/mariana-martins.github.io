import { PATHS } from '@/constants';
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'design-system',
    title: 'Nook UI Design System',
    description:
      'A React design system with 33 components and three tiers of tokens, documented for people and for AI agents, with accessibility enforced by the types.',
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
    id: 'working-with-ai-agents',
    title: 'Working with AI agents',
    description:
      'How I split the work between cloud and local AI models, teach them the rules, and test my docs on an agent that has never seen the project.',
    technologies: [
      'Claude Code',
      'Antigravity',
      'MLX-Serve',
      'Storybook MCP',
      'Figma MCP',
    ],
    githubUrl: 'https://github.com/mariana-martins/FitMySpace',
    caseStudyPath: PATHS.workingWithAgents,
  },
  {
    id: 'fit-my-space',
    title: 'Fit My Space',
    description:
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
