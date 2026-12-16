import homePage from '@/assets/fitmyspace/home.webp';
import baskets from '@/assets/fitmyspace/product-baskets.webp';
import deskOrganiser from '@/assets/fitmyspace/product-desk-organiser.webp';
import shoeRack from '@/assets/fitmyspace/product-shoe-rack.webp';
import spiceRack from '@/assets/fitmyspace/product-spice-rack.webp';
import { PATHS } from '@/constants';
import type { FitMySpaceCaseStudy } from '@/types';

export const fitMySpace: FitMySpaceCaseStudy = {
  eyebrow: 'Case study',
  title: 'Fit My Space',
  lead: 'A search engine for home organisation products, filtered by room and by store. Its screens moved onto my design system one component at a time, following a plan written in Markdown and carried out with Claude Code and models on my own machine.',
  status: {
    label: 'Work in progress',
    text: 'The search app is live and works end to end, and every screen is built from Nook UI, now at v0.11.0, the design system with a case study of its own. Next: sorting and favourites.',
  },
  role: 'Design and frontend, end to end',
  builtWith:
    'Next.js, TypeScript, CSS Modules, TanStack Query, Zod, MSW, Playwright, Claude Code, MLX-Serve, FLUX.2 [klein], GitHub Actions, Vercel',
  updated: '2026-12-16',
  links: [
    { label: 'Try the app', href: 'https://fitmyspace.vercel.app/' },
    { label: 'Read the design system case study', href: PATHS.designSystem },
    {
      label: 'View the code on GitHub',
      href: 'https://github.com/mariana-martins/FitMySpace',
    },
  ],
  product: {
    id: 'product',
    title: 'A catalogue with nothing for sale',
    paragraphs: [
      'Fit My Space is a portfolio project, not a store. The 20 products are sample data, the store names only label the listings, and the footer of every page says so.',
      'The product images are AI-generated. I ran the image model, FLUX.2 [klein], on my own machine, with one prompt per product. The prompts share a style, with soft daylight, a square crop and a calm mood, so 20 separate images read as one catalogue, and the prompts are in the repository with the code.',
    ],
    figure: {
      caption:
        'The home page. Everything on it is built from the design system, and the product images are AI-generated.',
      image: {
        src: homePage,
        alt: 'The Fit My Space home page: the heading “Everything in its place.”, a search field, room filters from Kitchen to Laundry, a store filter, and the first four of 20 products, each with an image, room, store, size and price.',
        width: 1280,
        height: 1060,
      },
    },
  },
  workflow: {
    id: 'workflow',
    title: 'From a written plan to a live app',
    paragraphs: [
      'The migration and the product images followed the same route: a specification in Markdown, a model to carry it out, and a result that had to pass its checks before it shipped.',
    ],
    scene: {
      caption:
        'A sketch of the search page. Dashed parts are the first version of the app, and green parts are built from Nook UI.',
      planTitle: 'From plan to live',
      modelsTitle: 'The models',
      models: [
        { id: 'claude', name: 'Claude Code', role: 'Cloud' },
        { id: 'qwen', name: 'Qwen3.8-27B', role: 'Local' },
        { id: 'swift', name: 'Swift-1.5-Qwen3.8-27B', role: 'Local' },
        { id: 'qwen-4', name: 'Qwen4-35B-A3B', role: 'Local' },
        { id: 'flux', name: 'FLUX.2 [klein]', role: 'Local, images' },
      ],
      products: [
        { id: 'spice-rack', src: spiceRack },
        { id: 'baskets', src: baskets },
        { id: 'shoe-rack', src: shoeRack },
        { id: 'desk-organiser', src: deskOrganiser },
      ],
      steps: [
        {
          id: 'before',
          text: 'The app works, on its own components and Tailwind. The plan for replacing them is written first.',
        },
        {
          id: 'drop-ins',
          task: 'Swap the drop-ins',
          text: 'Small parts first: breadcrumbs, badges, pagination and loading states.',
          models: ['claude', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'forms',
          task: 'Replace the form controls',
          text: 'Then the controls: the search field, the buttons and the store select.',
          models: ['claude', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'page-parts',
          task: 'Rebuild the page parts',
          text: 'Then the larger parts: navigation, filters, product cards and footer.',
          models: ['claude', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'layout',
          task: 'Move the layout',
          text: 'The page layout is the last legacy component to go.',
          models: ['claude', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'styles',
          task: 'Remove Tailwind',
          text: 'With every part moved, the styles become CSS Modules that read the tokens.',
          models: ['claude', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'images',
          task: 'Generate the product images',
          text: 'FLUX.2 draws the 20 product images on my machine, from one prompt each.',
          models: ['flux'],
        },
        {
          id: 'live',
          task: 'Ship it',
          text: 'The app goes live on Vercel.',
        },
      ],
    },
  },
  migration: {
    id: 'migration',
    title: 'A migration run from a specification',
    paragraphs: [
      'Before the first migration pull request, `docs/migration-plan.md` set out the work: the order, what replaces each legacy component, and the checks every pull request must pass. Claude Code worked through that plan, one row at a time.',
      'The rule was one legacy component per pull request, replaced across the whole app and deleted in the same change. The design system was never bent to fit an old screen: a gap became a design system pull request of its own. That is how the migration found real faults, such as a badge that stretched to fill its column.',
    ],
    plan: {
      caption: 'The order of the migration',
      columns: ['Step', 'Legacy components', 'What happened'],
      rows: [
        [
          '1. Drop-ins',
          'SkipLink, Pagination, Breadcrumbs, EmptyState, Skeleton, Badge',
          'Swapped for the Nook UI component that does the same job',
        ],
        [
          '2. Forms',
          'Button, Input, SearchInput, Select, CustomLink',
          'Became `Button`, `SearchField`, `Select` and `Link`',
        ],
        [
          '3. Page parts',
          'Filters, product card, grid and detail, search results, navigation, footer',
          'Rebuilt from components such as `Chip`, `Sheet` and `Card`, following the patterns in Storybook',
        ],
        [
          '4. Layout',
          'PageLayout',
          'Moved into the Next.js root layout and deleted',
        ],
      ],
    },
    records: [
      {
        id: 'smart-components',
        title: 'Smart components stay in the app',
        text: 'The design system holds no app state and fetches nothing, so a component that reads the URL, the search results or the app’s routes is not deleted when it migrates. It stays in the app, built only from design-system components, the way its pattern in Storybook shows it.',
      },
      {
        id: 'journeys',
        title: 'Check the journeys before migrating',
        text: 'Before the first migration pull request, Playwright tests covered search, filters, pagination and the not-found page, with selectors on roles and names so they survive the swap. Every migration pull request runs them.',
      },
    ],
    outcome: {
      caption: 'Before and after',
      columns: ['What changed', 'Before', 'After'],
      rows: [
        ['Legacy components, by the adoption script', '14', '0'],
        ['Design system components in use', '0 of 32', '19 of 33'],
        ['Styling', 'Tailwind utilities', 'CSS Modules that read the tokens'],
        [
          'Product images',
          'SVG placeholders',
          '20 AI-generated images, made on my machine',
        ],
      ],
    },
    closing: [
      'Tailwind left last, in four stacked pull requests. The pages matched pixel for pixel before and after, at four widths from phone to desktop.',
    ],
  },
  localModels: {
    id: 'local-models',
    title: 'Local models beside Claude Code',
    paragraphs: [
      'Not every task needs a cloud model. I run four models on my own machine with MLX-Serve: three language models for migration and logic, and an image model for the catalogue. It is a practical split: each side is better at something.',
    ],
    tradeoffs: {
      caption: 'Cloud and local, side by side',
      columns: ['What matters', 'Claude Code', 'Local models'],
      rows: [
        [
          'Privacy',
          'Prompts and code go to a cloud service',
          'Prompts, code and images stay on the machine',
        ],
        [
          'Cost',
          'Every request uses tokens',
          'No token bill: the cost is the hardware I already have',
        ],
        [
          'Speed',
          'Depends on the network and on usage limits',
          'Depends on my machine, with no network wait or usage limit',
        ],
        [
          'Used for',
          'The migration plan, and drafting the image prompts',
          'Migration and logic tasks, and every product image',
        ],
      ],
    },
    models: {
      caption: 'The models on MLX-Serve',
      columns: ['Model', 'Used for'],
      rows: [
        ['`Qwen3.8-27B`, 8-bit', 'Migration and logic'],
        ['`Swift-1.5-Qwen3.8-27B`, 8-bit', 'Migration and logic'],
        ['`Qwen4-35B-A3B`', 'Migration and logic'],
        [
          '`FLUX.2 [klein] 4B`, 4-bit',
          'The 20 product images, already live in the app',
        ],
      ],
    },
  },
  quality: {
    id: 'quality',
    title: 'Checked on every pull request',
    paragraphs: [
      'Playwright runs the app’s journeys in Chromium, with the keyboard path in WebKit too and the layout checked at phone size. They include a search the server never answers, and its “Try again”. jest-axe checks cover the app’s components and its not-found and error pages, alongside unit and integration tests with MSW standing in for the API. GitHub Actions runs them all, with a production build, and the main branch only accepts a change once five CI jobs have passed.',
    ],
    stats: [
      { value: '1,245', label: 'unit and integration tests' },
      { value: '19', label: 'design system components in use' },
      { value: '0', label: 'legacy components left' },
      { value: '20', label: 'AI-generated product images' },
    ],
  },
};
