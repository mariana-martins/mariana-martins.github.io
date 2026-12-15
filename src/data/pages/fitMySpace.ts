import fillVariants from '@/assets/fitmyspace/fill-variants.webp';
import homePage from '@/assets/fitmyspace/home.webp';
import outlineVariants from '@/assets/fitmyspace/outline-variants.webp';
import pseudoStates from '@/assets/fitmyspace/pseudo-states.webp';
import sagePalette from '@/assets/fitmyspace/sage.webp';
import textFieldError from '@/assets/fitmyspace/textfield-error.webp';
import type { FitMySpaceCaseStudy } from '@/types';

export const fitMySpace: FitMySpaceCaseStudy = {
  eyebrow: 'Case study',
  title: 'Fit My Space',
  lead: 'A search engine for home organisation products across stores, filtered by room and by store, and the design system every screen is built from.',
  status: {
    label: 'Work in progress',
    text: 'The search app works end to end, and every screen is built from the design system. At v0.10.0 it has 33 components and 22 patterns in Storybook, which is its source of truth, and all 33 components are in Figma too. The app moved onto it one legacy component per pull request, then off Tailwind, and uses 19 of the 33. The newest work is documentation an AI agent can build from, and product images for the sample catalogue. Next: a screen reader test plan, screenshots for more components, sorting and favourites.',
  },
  role: 'Design and frontend, end to end',
  builtWith:
    'Next.js, TypeScript, CSS Modules, TanStack Query, Zod, Radix Primitives, Style Dictionary, Storybook, Playwright, Stylelint, GitHub Actions',
  updated: '2026-12-15',
  appUrl: 'https://fitmyspace.vercel.app/',
  githubUrl: 'https://github.com/mariana-martins/FitMySpace',
  storybookUrl:
    'https://mariana-martins.github.io/FitMySpace/?path=/story/design-system-introduction--welcome',
  figmaUrl:
    'https://www.figma.com/design/2vgKu1CEc6b79vwFHLYcFM/FitMySpace-Design-System?node-id=0-1',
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
  decisions: {
    id: 'decisions',
    title: 'Decisions written down',
    paragraphs: [
      'A design system is mostly decisions, and a decision that lives in my head is lost the day I forget why. So the ones that outlive a pull request are Architecture Decision Records in the repository: what was decided, why, and what follows. A decision that changes gets a new record, and the old one stays.',
      'The rest of the process is written down too. A breaking change gets a `BREAKING CHANGE:` footer and a migration note, and the old API keeps working, marked `@deprecated`, for one minor version. Every pull request answers “Breaking?”, release-it turns the conventional commits into a version and a changelog, and a Contributing & Accessibility page in Storybook gives the order to build a new component in, from tokens to patterns.',
    ],
    records: [
      {
        id: 'source-of-truth',
        title: 'Code is the source of truth',
        text: 'Storybook is where design review happens. Figma follows the code: each component’s stories link to its node in the file, and a script lists the tokens that changed since the last sync. A gap there is a choice, not drift.',
      },
      {
        id: 'combobox',
        title: 'A combobox written by hand',
        text: 'Radix has no combobox, and a headless library would bring a second interaction model. So `Combobox` follows the WAI-ARIA list autocomplete pattern, with `aria-activedescendant` and the result count announced.',
      },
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
      {
        id: 'css-modules',
        title: 'One way to style',
        text: 'Tailwind’s utilities sit in a cascade layer, which loses to unlayered CSS Modules, so four times during the migration a class did nothing. Now every style is a CSS Module that reads the tokens, a size no token holds gets a tier-2 role first, and the pages matched pixel for pixel before and after Tailwind left.',
      },
      {
        id: 'agent-docs',
        title: 'Docs an agent can read',
        text: 'The Storybook MCP gives an agent each component’s JSDoc, its props and its first stories, but never the docs set in a story’s parameters. So each component’s description lives in its JSDoc, with a summary, the import line, and where native props and the ref go.',
      },
    ],
  },
  tokens: {
    id: 'tokens',
    title: 'Three tiers of tokens',
    paragraphs: [
      'In the design system every visual decision lives in a token, and references only point one way. Primitives say which values exist, semantic tokens say what a value is for, and component tokens are the component’s own API: what the primary button uses when it is hovered, focused or disabled. I followed Brad Frost’s methodology for the split.',
      'Style Dictionary turns the three tiers of JSON into 1,478 CSS custom properties. Because it keeps each reference as a `var()`, changing what “brand” means is a one-line change in tier 2, and every component follows.',
      'It also writes every token, with its resolved value, to a JSON file that the Storybook foundation pages are built from: colour, spacing, size, radii, borders, shadow, layers, motion, focus and typography. The documentation cannot fall behind the tokens, because it is the tokens.',
    ],
    steps: [
      { tier: 'Tier 1 · Primitive', token: 'colour.sage.700' },
      {
        tier: 'Tier 2 · Semantic',
        token: 'semantic.colour.background.brand.base',
      },
      {
        tier: 'Tier 3 · Component',
        token: 'component.button.primary.fill.background.default',
      },
      { tier: 'In use', token: 'Button.module.css' },
    ],
    flowCaption:
      'How one colour reaches the primary button. Each tier only references the one before it, and Style Dictionary keeps those references as `var()` in the generated CSS.',
    palette: {
      caption:
        'Tier 1 in Storybook: the Sage palette, with the 700 that brand points at.',
      image: {
        src: sagePalette,
        alt: 'Storybook page for the Sage brand palette: ten swatches from Sage 50 to Sage 900, light to dark green, each labelled with its hex value and its CSS variable, from var(--ds-colour-sage-50) to var(--ds-colour-sage-900), with a button to copy the variable.',
        width: 920,
        height: 618,
      },
    },
  },
  types: {
    id: 'types',
    title: 'Accessibility the compiler enforces',
    paragraphs: [
      'Components are composed on Radix primitives rather than taken from a component library. Radix brings the keyboard and screen reader behaviour; the markup, styling and states stay mine.',
      'The Button’s props are a discriminated union. Give it visible text and `aria-label` is optional; make it icon-only and `aria-label` becomes required. Forgetting it is a type error in the editor, not a finding in an audit months later.',
    ],
    codeCaption:
      'Simplified from Button.types.ts, with two usages: the icon-only button without a label does not compile.',
    states: {
      caption:
        'The Button in Storybook: six variants, fill and outline, and its interaction states. A third, ghost appearance came in v0.2.0.',
      images: [
        {
          src: fillVariants,
          alt: 'Fill buttons in six variants: Primary, Secondary, Error, Success, Warning and Information.',
          width: 680,
          height: 73,
        },
        {
          src: outlineVariants,
          alt: 'The same six variants as outline buttons.',
          width: 680,
          height: 73,
        },
        {
          src: pseudoStates,
          alt: 'A primary button in four states: default, hover, active, and focus visible with an outer ring.',
          width: 446,
          height: 73,
        },
      ],
    },
    field: {
      paragraphs: [
        'Forms follow the same rule. A TextField marked `invalid` must be given an `error`, so a field can never turn red without saying what went wrong (WCAG 3.3.1). The field wires its label, hint and error to the native input with `htmlFor` and `aria-describedby`, and a screen reader hears the hint before the error.',
      ],
      caption:
        'The TextField’s error state in Storybook. Its interaction test checks that the input is marked invalid and described by the hint, the error and the unit, in that order.',
      image: {
        src: textFieldError,
        alt: 'A text field labelled Room depth holding -40, with a cm unit and a red border. Below it, the hint “Measure wall to wall.” and, in red with an alert icon, the error “Enter a room depth above 0 cm.”',
        width: 384,
        height: 167,
      },
    },
  },
  guardrails: {
    id: 'guardrails',
    title: 'Rules the pipeline enforces',
    paragraphs: [
      'A rule in a README holds until someone is in a hurry. So each rule of the design system has a check that fails the commit or the CI run, and the Storybook on GitHub Pages only publishes once every CI job has passed. The main branch is protected: a change goes through a pull request, and five CI jobs must pass before it can merge.',
    ],
    checks: [
      {
        id: 'tiers',
        rule: 'No component skips a tier',
        check:
          'A test reads the token JSON and fails if a tier-3 token points past tier 2, and Stylelint rejects tier-1 tokens in any CSS, in the app as in the design system.',
      },
      {
        id: 'contrast',
        rule: 'Every state meets WCAG 2.2 AA contrast',
        check:
          'A test resolves the colour tokens of 26 components to hex and checks each pair in every interactive state: 4.5:1 for text, 3:1 for borders and focus rings. It needs no browser, so it covers the hover and active states axe never sees.',
      },
      {
        id: 'tokens',
        rule: 'Every token exists',
        check:
          'A misspelled `var(--ds-…)` fails silently in the browser. Stylelint checks the CSS, a test checks the TypeScript and MDX, and `tokens:check` fails if tokens.css drifts from the JSON.',
      },
      {
        id: 'imports',
        rule: 'The app goes through one door',
        check:
          'ESLint rejects any import from inside the design system folder, so components can move without breaking the app. Inside the design system, only the icon registry may import Lucide.',
      },
    ],
  },
  agents: {
    id: 'agents',
    title: 'Documentation an agent can build from',
    paragraphs: [
      'AI agents write interface code now, and one that cannot find the right component invents it. So the design system has an index made for them: `llms.txt` lists every component, pattern and foundation page with a link, and `manifest.json` holds each component’s props and accessibility notes. Both are generated from the stories, the types and the pattern pages, and CI fails when they fall behind.',
      'I test the documentation by giving it to an agent with no access to the component source. In the latest run, on 14 December, it built a preferences form with the right components and real props, and the types and linting passed. It also showed where the docs fell short: examples with import paths the app does not allow, parts missing from the index, and a few layout choices it had to guess. Those are fixed, and the next run will show whether the fixes work.',
    ],
  },
  quality: {
    id: 'quality',
    title: 'Tested like a product',
    paragraphs: [
      'jest-axe checks cover the design system components, the app’s components and its not-found and error pages, alongside unit and integration tests with MSW standing in for the API. In Storybook, every story is checked with axe in a real browser, alongside its interaction tests. Playwright runs the app’s journeys in Chromium, with the keyboard path in WebKit too and the layout checked at phone size. They include a search the server never answers, and its “Try again”. Playwright also compares screenshots of 11 of the components with a baseline, so a token change that shifts a colour or a size fails the run. GitHub Actions runs them all on every pull request, with formatting, linting, types, the token and manifest checks and a production build.',
    ],
    stats: [
      { value: '1,241', label: 'unit and integration tests' },
      { value: '320', label: 'Storybook interaction and axe tests' },
      { value: '1,478', label: 'generated CSS tokens' },
      { value: '33', label: 'components, in 22 patterns' },
    ],
  },
};
