import nookUi from '@/assets/fitmyspace/nook-ui.webp';
import sagePalette from '@/assets/fitmyspace/sage.webp';
import textFieldError from '@/assets/fitmyspace/textfield-error.webp';
import { PATHS } from '@/constants';
import type { DesignSystemCaseStudy } from '@/types';

export const designSystem: DesignSystemCaseStudy = {
  eyebrow: 'Case study',
  title: 'Nook UI Design System',
  lead: 'Nook UI is a React design system with 33 components, 22 patterns and 1,478 design tokens, documented for people and for AI agents. I set the architecture and the rules, and agents help me build it.',
  role: 'Design and frontend, end to end',
  builtWith:
    'React, TypeScript, CSS Modules, Radix Primitives, Style Dictionary, Storybook, Figma MCP, Antigravity, Claude Code, MLX-Serve, Vitest, Playwright, Stylelint, GitHub Actions',
  updated: '2026-12-17',
  links: [
    {
      label: 'Explore Storybook',
      href: 'https://mariana-martins.github.io/FitMySpace/?path=/story/design-system-introduction--welcome',
    },
    {
      label: 'See it in Figma',
      href: 'https://www.figma.com/design/2vgKu1CEc6b79vwFHLYcFM/Nook-UI-Design-System?node-id=0-1',
    },
    {
      label: 'Code on GitHub',
      href: 'https://github.com/mariana-martins/FitMySpace',
    },
  ],
  cover: {
    caption: 'A few pieces of Nook UI, straight from Storybook.',
    image: {
      src: nookUi,
      alt: 'The Nook UI logo beside a collage of its parts: a product card for a bamboo shower caddy, a warning that a wardrobe is pickup only, a page of results with pagination, a “Will it fit?” check and a preferences form.',
      width: 1408,
      height: 760,
    },
  },
  ai: {
    id: 'ai',
    title: 'Planning the system with AI',
    paragraphs: [
      'I had been taking Brad Frost’s design system courses, and I wanted to put everything I was learning into practice. Nook UI is where I did it.',
      'It began as a chat, not as code. I spent about ninety prompts asking Gemini everything I could think of about token tiers, naming and how a component’s API should read. Picture the student in the front row whose hand never goes down.',
      'At first I asked about one topic at a time. Then I changed the question: “What if we decide everything before touching the code?” From there, the chat became a planning session. We worked through the token architecture, the folder structure and the rules for component APIs, and it all went into a `PLANNING.md` file before any code was written.',
      'The plan also said who would do what. Antigravity, a coding agent, would generate the first tier of tokens, the raw values. I kept the other two tiers for myself, because they decide what a colour means and where it is used, and I wanted to make those calls.',
      'Styling was my call too. Gemini suggested several options, and I chose Tailwind because I wanted more experience with it. Then I noticed that Tailwind had already made its own choices about type, spacing and colour, and I was busy making mine. It also left the rules loose. What would stop a developer, a year from now, from using a Tailwind text class instead of the typography the design system offers? Nothing. I could have replaced Tailwind’s theme with my tokens, but one-off values like `text-[13px]` would still get through without another lint rule.',
      `CSS Modules don’t bring opinions of their own, so the design tokens can set the rules, and a linter can check that they are followed. The design system moved over in June, and [Fit My Space](${PATHS.fitMySpace}), the app built on it, followed in December.`,
    ],
    comic: {
      lines: [
        { from: 'agent', text: 'All done! It looks perfect ✨' },
        { from: 'margot', text: 'The button is behind the footer.' },
        { from: 'agent', text: 'You’re absolutely right! Fixed ✨' },
        { from: 'margot', text: 'Now there are two buttons.' },
      ],
      caption:
        'Margot, my Japanese Spitz and head of code review. Accepts payment in treats.',
    },
    closing: [
      'By November the rules were written down, and most of the 33 components were built that month with agents. I still made some by hand, and then the roles flipped: I built the breadcrumb myself and asked the agent to check it for bugs. Yes, the robot reviewed me.',
      'There were cultural differences, too. One local model started answering me in European Portuguese. I’m Brazilian, so I had to ask it to come back across the Atlantic.',
      'A lot has changed since those ninety prompts: the tools, the models, how much I hand over. One thing hasn’t. When an agent says “all done!”, that’s where my part starts.',
    ],
  },
  team: {
    id: 'team',
    title: 'Building it with a team of agents',
    paragraphs: [
      'No single model is the best at everything, so I split the work. Antigravity and Claude help me plan, smaller models on my own Mac write many of the first drafts, and Claude reviews the code. I open the page, check the code and decide what gets merged.',
      'Agents start every session from zero, so the repository remembers for them. The rules live in `AGENTS.md`, and the docs are written for agents as well as for people. To find out whether the docs are good enough, I hand them to an agent that has never seen the project and ask it to build a screen. Wherever it has to guess, the docs are missing something.',
    ],
    link: {
      label: 'Read how I work with AI agents',
      href: PATHS.workingWithAgents,
    },
  },
  workflow: {
    id: 'workflow',
    title: 'From a written plan to a documented component',
    paragraphs: [
      'Most components start as a written plan: the API, the states, the tokens they need and the Radix primitive they build on. Figma is where I explore the brand and the look. Early on, only `Button` and the icons were drawn there. The other components went from plan to code, and joined the Figma file later.',
      'Next, an agent builds the component, following `AGENTS.md`. It starts from a Radix primitive when there is one, so keyboard and focus behaviour come from a well-tested base, and it checks the ARIA attributes against MDN before writing the API. Every component gets the same set of files: the component, its types, a CSS Module, unit tests, stories and an index file for the exports.',
      'The colours, sizes and spacing come from design tokens. They are written in JSON, and Style Dictionary turns them into the CSS variables that the component reads. The stories work as tests as well: each one runs in a real browser, where its interactions are tested and axe looks for accessibility problems. If one of them fails in CI, the component can’t be merged.',
      'After the merge, the new version of Storybook is published automatically. The JSDoc comment above each component feeds both the docs page that people read and the Storybook MCP that agents query, so there is only one description to keep up to date. A script also generates `manifest.json` and `llms.txt`, an index of everything in the system, because people are not the only audience. Agents read the docs too, and honestly, more carefully than most of us.',
    ],
    flow: {
      caption:
        'The plan and the code lead. Figma is updated from the code once a component is ready.',
      stages: [
        {
          id: 'plan',
          label: 'Plan',
          step: 'It starts with a written plan. Figma is for the brand and exploration.',
          nodes: [
            {
              id: 'plan',
              icon: 'plan',
              title: 'Written plan',
              detail: 'API, states and tokens',
            },
            {
              id: 'figma',
              icon: 'design',
              title: 'Figma',
              detail: 'Brand and exploration',
            },
          ],
        },
        {
          id: 'build',
          label: 'Build',
          step: 'Claude Code and local models build it, following `AGENTS.md`.',
          nodes: [
            {
              id: 'claude-code',
              icon: 'agent',
              title: 'Claude Code',
              detail: 'Components, stories, tests and docs',
              from: ['plan', 'figma'],
            },
            {
              id: 'local-models',
              icon: 'model',
              title: 'Local models',
              detail: 'First drafts, on my Mac with MLX-Serve',
              from: ['plan'],
            },
          ],
        },
        {
          id: 'system',
          label: 'System',
          step: 'Tokens and components all pass the same checks.',
          nodes: [
            {
              id: 'tokens',
              icon: 'tokens',
              title: 'Design tokens',
              detail: '1,478, on three tiers',
              from: ['claude-code', 'local-models'],
            },
            {
              id: 'components',
              icon: 'component',
              title: 'React components',
              detail: '33, on Radix Primitives',
              from: ['claude-code', 'local-models'],
            },
          ],
        },
        {
          id: 'use',
          label: 'Use',
          step: 'People read Storybook. Agents read the same docs.',
          nodes: [
            {
              id: 'storybook',
              icon: 'docs',
              title: 'Storybook',
              detail: 'For people, plus an MCP for agents',
              from: ['tokens', 'components'],
            },
            {
              id: 'agent-index',
              icon: 'index',
              title: 'Agent index',
              detail: '`llms.txt` and `manifest.json`',
              from: ['tokens', 'components'],
            },
            {
              id: 'agent-rules',
              icon: 'rules',
              title: 'Agent rules',
              detail: '`AGENTS.md` and pinned skills',
              from: ['tokens', 'components'],
            },
          ],
        },
      ],
    },
    closing: [
      'Then a real product puts it to work. Fit My Space, my search app for home organisation products, was the first one built on Nook UI, and you can [try a search in the live app](https://fitmyspace.vercel.app/). When the app needs something the system doesn’t have, the change is made in Nook UI first, in a pull request of its own.',
    ],
  },
  tokens: {
    id: 'tokens',
    title: 'Three tiers of tokens, like a layer cake',
    paragraphs: [
      'A good token system is all about the layers. I’m on a very serious quest for Melbourne’s best tiramisu, so that was my first comparison, until I was reminded that a proper one has more than three layers. So today we’re having cake.',
      'The idea is to keep a colour from being tied to a component by accident. A button shouldn’t know that it is green. It should only know that it uses the main brand colour, and that colour can then change in one place. So the tokens live in three tiers, and each layer only touches the one below it.',
    ],
    cake: {
      caption: 'One slice of Nook UI. Best read from the bottom up.',
      layers: [
        {
          tier: 'Tier 3: component',
          ingredient: 'Strawberry sponge',
          text: 'The finishing touch. It says exactly where a value goes, like the background of the primary button.',
        },
        {
          tier: 'Tier 2: semantic',
          ingredient: 'Vanilla sponge',
          text: 'It holds everything together. It says what a value is for, like the brand background.',
        },
        {
          tier: 'Tier 1: primitive',
          ingredient: 'Chocolate sponge',
          text: 'The base. Raw values with no opinion, like a shade of green.',
        },
      ],
    },
    build: [
      'Style Dictionary turns the three tiers of JSON into 1,478 CSS custom properties. It keeps every reference as a `var()`, so changing what “brand” means is a one-line change in the middle tier, and every component follows.',
      'It also feeds the Storybook pages that document the tokens. Those docs can’t fall behind the tokens, because they are the tokens. Here is one colour on its way up to the primary button.',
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
      'How one colour reaches the primary button, from the raw value to the CSS.',
    palette: {
      caption:
        'The Sage palette in Storybook. The brand colour points at number 700.',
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
    title: 'Accessibility built into the types',
    paragraphs: [
      'Some accessibility mistakes are invisible. An icon button without a label looks perfect on the screen, and only someone using a screen reader finds out that it has no name. It’s an easy thing to forget, for me and for an agent, so I want the code to complain before any user has to.',
      'TypeScript is good at complaining. In Nook UI, the `Button` accepts two sets of props. With visible text, `aria-label` is optional, because the text already names the button. With only an icon, `aria-label` is required. Leave it out and the editor underlines the mistake while you are still typing.',
    ],
    codeCaption:
      'Simplified from `Button.types.ts`. The icon-only button without a label doesn’t compile.',
    field: {
      paragraphs: [
        'The same idea works for form errors. A red border alone doesn’t tell anyone what went wrong, so when a `TextField` is marked as `invalid`, its type also asks for an `error` message (WCAG 3.3.1). The component then connects that message to the input, and a screen reader reads the hint first and the error after it.',
      ],
      caption: 'An invalid field always says what went wrong.',
      image: {
        src: textFieldError,
        alt: 'A text field labelled Room depth holding -40, with a cm unit and a red border. Below it, the hint “Measure wall to wall.” and, in red with an alert icon, the error “Enter a room depth above 0 cm.”',
        width: 384,
        height: 167,
      },
    },
    closing: [
      'Types can’t catch everything, though. They know that a label exists, but not whether it makes sense. They can’t press the Tab key or measure contrast, either. For keyboard and focus behaviour, the more complex components rely on Radix Primitives. For the rest, there are guardrails.',
    ],
  },
  guardrails: {
    id: 'guardrails',
    title: 'Guardrails that catch mistakes early',
    paragraphs: [
      'A rule in a README holds until someone is in a hurry. A guardrail holds anyway: it is a check that runs by itself and fails the commit or the CI run when a rule is broken. Every change goes through a pull request and needs five green CI jobs before it can merge. Storybook only publishes once they have all passed.',
    ],
    checks: [
      {
        id: 'tiers',
        rule: 'No skipping layers',
        check:
          'A test reads the token JSON and fails if a component token reaches past the middle layer. Stylelint turns bottom-layer tokens away in any CSS, in the app too.',
      },
      {
        id: 'contrast',
        rule: 'Contrast, even on hover',
        check:
          'A test checks the colours of 26 components in every interactive state against WCAG 2.2 AA. That includes hover and active, which axe never sees.',
      },
      {
        id: 'tokens',
        rule: 'No imaginary tokens',
        check:
          'A misspelled `var(--ds-…)` fails silently in the browser. Here it fails loudly: in the CSS, the TypeScript and the docs.',
      },
      {
        id: 'imports',
        rule: 'One front door',
        check:
          'The app can only import the design system from its entry point. ESLint guards the windows, so components can move without breaking a page.',
      },
    ],
  },
  quality: {
    id: 'quality',
    title: 'Testing every component',
    paragraphs: [
      'This is the unglamorous part, and the reason I can change a token without holding my breath. Every story is checked with axe in a real browser, next to its interaction tests, and a single WCAG violation fails the run.',
      'Playwright also takes screenshots of all 33 components and compares them with the last approved ones. If a colour shifts or a button grows, I hear about it before anyone else does.',
    ],
    stats: [
      { value: '33', label: 'components, in 22 patterns' },
      { value: '1,478', label: 'generated CSS tokens' },
      { value: '320', label: 'Storybook interaction and axe tests' },
      { value: '207', label: 'screenshot tests, over all 33 components' },
    ],
  },
  inspection: {
    id: 'inspection',
    title: 'A health check for the design system',
    paragraphs: [
      'Once in November and again in December, Claude Code inspected Nook UI with Brad Frost’s inspection skill. Think of a building inspector with ten stops on the list, from accessibility to agent access. Every finding needs evidence, and whatever it can’t check has to be marked as not inspected. No bluffing.',
    ],
    scores: {
      caption: 'From 18 November to 14 December',
      scores: [
        { label: 'Overall', before: 65, after: 79, outOf: 100 },
        {
          label: 'Figma, code and docs in step',
          before: 4,
          after: 7,
          outOf: 10,
        },
        { label: 'Feedback and adoption', before: 4, after: 7, outOf: 10 },
        { label: 'Coverage', before: 6, after: 8, outOf: 10 },
        { label: 'Agent access', before: 6, after: 8, outOf: 10 },
      ],
    },
    closing: [
      'Each inspection ends in a to-do list, and I choose what to take from it. Seven of the eight items from December are done. The one still open is a test plan with screen readers, and it’s next.',
      'And yes, I can see the irony: the agent that helps build the system also marks the exam. So I treat the score as a hint and the evidence as the result.',
    ],
  },
  steps: {
    id: 'steps',
    title: 'Five steps for starting a design system',
    paragraphs: [
      'Nook UI began with about ninety questions in a chat. Today it has 33 components, rules that people and agents can both follow, and a real app that depends on it. Looking back, the components were the quick part. Most of them were built in a single month, and that only worked because the plan, the tokens and the rules were already there.',
      'The same idea runs through all of it: make a decision once, write it down, and put it where something can check it. A colour gets its meaning in one tier of tokens. A missing label is an error in the editor. A skipped layer fails a test. That’s what lets me hand so much of the work to agents and still know what to look for when it comes back.',
      'If I started another design system tomorrow, these are the five things I’d do first. Four of them could have been on my list years ago. The second one is new: agents read the docs now too, so I’d write for them from day one.',
    ],
    items: [
      {
        id: 'contract',
        title: 'Agree on the rules before the buttons',
        text: 'Start with the three layers of tokens and the decisions that are painful to change later: what the source of truth is, how styles are written, and where the app may import from. Write them down on day one, while everyone still remembers why.',
      },
      {
        id: 'agent-readiness',
        title: 'Make it readable for agents',
        badge: 'Day 1',
        text: 'An agent may well be your first user, and it only knows what you wrote down. This is easy with one component to describe and a chore with thirty. Once it’s in place, give a fresh agent nothing but the docs and ask it to build something. Wherever it guesses, you’ve found a gap.',
        checklist: [
          {
            term: 'Agent rules',
            text: '`AGENTS.md`, with the conventions, the limits and the checks to run',
          },
          {
            term: 'A manifest',
            text: 'each component’s props and accessibility notes, generated from the code',
          },
          {
            term: 'An index',
            text: '`llms.txt`, with a link to every component, pattern and foundation page',
          },
          {
            term: 'Structured docs',
            text: 'always in the same order, with the import line included',
          },
          {
            term: 'Skills',
            text: 'repeatable jobs, such as an inspection, kept in the repository',
          },
          {
            term: 'A drift check',
            text: 'CI fails when a generated file falls behind the code',
          },
        ],
      },
      {
        id: 'guardrails',
        title: 'Put up guardrails',
        text: 'The guardrail on a mountain road doesn’t drive for you. It’s there for the one moment when you get distracted. In a design system, it’s an automatic check between a mistake and your users: a type that asks for the missing label, a lint rule that rejects a token that doesn’t exist, a test that measures contrast. People need them on a busy day, and agents need them every day, because they work fast and start each session from zero. So when a rule matters, don’t stop at writing it down. Give it a check that can say no.',
      },
      {
        id: 'patterns',
        title: 'Share recipes, not only ingredients',
        text: 'A list of components doesn’t tell anyone how to cook a page. Show patterns that combine them, with the problem each one solves. They also save you from adding one more prop for every new layout.',
      },
      {
        id: 'sync',
        title: 'Decide who leads, design or code',
        text: 'Either can work, as long as everyone knows which one it is. In Nook UI the code leads and Figma follows, with a script that tells me when the two have drifted apart.',
      },
    ],
  },
};
