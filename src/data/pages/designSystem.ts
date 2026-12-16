import fillVariants from '@/assets/fitmyspace/fill-variants.webp';
import outlineVariants from '@/assets/fitmyspace/outline-variants.webp';
import pseudoStates from '@/assets/fitmyspace/pseudo-states.webp';
import sagePalette from '@/assets/fitmyspace/sage.webp';
import textFieldError from '@/assets/fitmyspace/textfield-error.webp';
import type { DesignSystemCaseStudy } from '@/types';

export const designSystem: DesignSystemCaseStudy = {
  eyebrow: 'Case study',
  title: 'Nook UI Design System',
  lead: 'The design system behind Fit My Space: 33 components, 22 patterns and three tiers of tokens. AI agents do much of the build, inside rules I wrote. They also test the docs, inspect the system, and are one of the two audiences it is written for.',
  status: {
    label: 'Work in progress',
    text: 'At v0.11.0, every component and pattern is in Storybook, which is the source of truth, and all 33 components are in Figma too. Every screen of Fit My Space is built from Nook UI, using 19 of the 33. Next: a screen reader test plan, and another run of the test with a fresh agent.',
  },
  role: 'Design and frontend, end to end',
  builtWith:
    'React, TypeScript, CSS Modules, Radix Primitives, Style Dictionary, Storybook, Figma MCP, Claude Code, MLX-Serve, Vitest, Playwright, Stylelint, GitHub Actions',
  updated: '2026-12-16',
  links: [
    {
      label: 'Explore the live Storybook',
      href: 'https://mariana-martins.github.io/FitMySpace/?path=/story/design-system-introduction--welcome',
    },
    {
      label: 'Design system in Figma',
      href: 'https://www.figma.com/design/2vgKu1CEc6b79vwFHLYcFM/FitMySpace-Design-System?node-id=0-1',
    },
    {
      label: 'View the code on GitHub',
      href: 'https://github.com/mariana-martins/FitMySpace',
    },
  ],
  ai: {
    id: 'ai',
    title: 'What I do, and what AI does',
    paragraphs: [
      'I decide what Nook UI is: its look, its rules, and what gets merged. Claude Code works inside those decisions, in four different jobs. It builds, it reads and updates the Figma file, it inspects the whole system, and it stands in for the agent that will one day use the docs without me there to explain them.',
    ],
    stats: [
      {
        value: '217',
        label: 'of 336 commits co-authored with Claude, at v0.11.0',
      },
      { value: '4', label: 'tests of the docs with a fresh agent' },
      { value: '0', label: 'props invented in the latest test' },
      { value: '79', label: 'out of 100 in the latest inspection, up from 65' },
    ],
    roles: {
      caption: 'Who does what',
      columns: ['Job', 'Me', 'AI agent'],
      rows: [
        [
          'Build',
          'Write the rules, and review every change before it is committed',
          'Writes the component, its stories, tests and docs, then runs the checks and reports what failed',
        ],
        [
          'Design in Figma',
          'Set the look, and decide what reaches Figma and what waits',
          'Reads component nodes and syncs variables through the Figma MCP, in as few calls as it can',
        ],
        [
          'Inspect',
          'Choose what gets fixed, and when',
          'Scores ten areas, cites the evidence for each finding, and writes a work order',
        ],
        [
          'Test the docs',
          'Fix the docs where the agent had to guess',
          'Builds a form from the docs alone, with no access to the component source',
        ],
      ],
    },
  },
  workflow: {
    id: 'workflow',
    title: 'From a Figma component to one an agent can use',
    paragraphs: [
      'A component is designed in Figma, built by a model that works inside written rules, and published with documentation that the next person, or the next agent, can build from.',
    ],
    flow: {
      caption:
        'How a component moves through the system. Once it is built, the code is the source of truth, and Figma follows it.',
      stages: [
        {
          id: 'design',
          label: 'Design',
          step: 'A component starts in Figma. Claude Code reads its node through the Figma MCP.',
          nodes: [
            {
              id: 'figma',
              icon: 'design',
              title: 'Figma',
              detail: 'Components and variables, read through the Figma MCP',
            },
          ],
        },
        {
          id: 'build',
          label: 'Build',
          step: 'Claude Code and three local models do the work, inside the rules in `AGENTS.md`.',
          nodes: [
            {
              id: 'claude-code',
              icon: 'agent',
              title: 'Claude Code',
              detail: 'Components, stories, tests and docs',
              from: ['figma'],
            },
            {
              id: 'local-models',
              icon: 'model',
              title: 'Local models',
              detail: 'Three language models on MLX-Serve',
              from: ['figma'],
            },
          ],
        },
        {
          id: 'system',
          label: 'System',
          step: 'The result is tokens and components, and every one has to pass the same checks.',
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
          step: 'People read Storybook. Agents read the same docs through its MCP, with an index and rules made for them.',
          nodes: [
            {
              id: 'storybook',
              icon: 'docs',
              title: 'Storybook',
              detail: 'For people, and for agents through its MCP',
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
  },
  building: {
    id: 'building',
    title: 'Rules first, then speed',
    paragraphs: [
      'An agent can write a component in minutes. Writing the thirtieth one so that it looks like the first takes rules. `AGENTS.md` sets out the token tiers, the story structure, the accessibility rules and the checks to run, and it also says how I want to work.',
    ],
    rules: [
      {
        id: 'review',
        title: 'I review before it is committed',
        text: 'An agent does not commit or push until I ask. It leaves the work open, lists what changed, and I read it first.',
      },
      {
        id: 'scope',
        title: 'Stay inside the task',
        text: 'A problem found somewhere else is reported, not fixed in passing. I decide whether it becomes a change of its own.',
      },
      {
        id: 'consistency',
        title: 'Consistency beats novelty',
        text: 'Before deciding how something should look or work, the agent checks how the code already does it, and follows that. `Button` is the reference.',
      },
      {
        id: 'sources',
        title: 'Check the source, not memory',
        text: 'For each new component the agent reads MDN for the ARIA guidance and the types of the native element, instead of relying on what a model remembers.',
      },
    ],
    tools: {
      caption: 'The tools, and where each one runs',
      columns: ['Tool', 'Where it runs', 'What it is for'],
      rows: [
        [
          'Claude Code',
          'In my terminal, on a cloud model',
          'Components, stories, tests and docs, checked against `AGENTS.md`',
        ],
        [
          'Figma MCP',
          'On Figma’s server. The free plan allows about 20 calls a month',
          'Reading components and syncing variables. `npm run figma:drift` finds the tokens that changed without spending a call',
        ],
        [
          'Storybook MCP',
          'On my machine, while Storybook runs',
          'Giving an agent each component’s docs, props and examples',
        ],
        [
          'Local models',
          'On my machine, through MLX-Serve, with no token bill or quota',
          'Code and documentation work with `Qwen3.8-27B` and `Swift-1.5-Qwen3.8-27B`, both at 8-bit, and `Qwen4-35B-A3B`',
        ],
      ],
    },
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
  agents: {
    id: 'agents',
    title: 'Documentation an agent can build from',
    paragraphs: [
      'AI agents write interface code now, and one that cannot find the right component invents it. So everything an agent needs to know has one place in the repository, and where it can, a check that keeps it true.',
    ],
    sources: {
      caption: 'What an agent needs, and where it finds it',
      columns: ['The agent asks', 'Where it looks', 'What keeps it true'],
      rows: [
        [
          'What are the rules here?',
          '`AGENTS.md`, which `CLAUDE.md` and an always-on agent rule point to',
          'One file to edit: if a rule elsewhere disagrees, `AGENTS.md` wins',
        ],
        [
          'Which components exist?',
          '`llms.txt`, published with Storybook, and `manifest.json`, with each component’s props and accessibility notes',
          'Generated from the stories, the types and the pattern pages. CI fails when they fall behind',
        ],
        [
          'How do I use this one?',
          'The Storybook MCP, or the same docs from the command line',
          'It prints the component’s own JSDoc, props and stories, with the import line the app uses',
        ],
        [
          'Which token do I need?',
          'The Token Reference: every semantic token with its value and purpose',
          'Generated from the token JSON. Stylelint rejects a name that is not there',
        ],
        [
          'How do I review the system?',
          'Skills in `.agents/skills`',
          'The two inspection skills are pinned by hash',
        ],
      ],
    },
    choosing: [
      'An index says what exists. The harder question is which component to pick. So the docs of each one say when to use it, and name the one to use instead when it is the wrong choice. Put side by side, those lines are a decision map.',
    ],
    map: {
      caption:
        'An illustration, with rules from the Nook UI docs. It is based on the test of 14 December, when the brief asked for a switch in a form that is submitted, and the rule in the docs made the agent question it.',
      title: 'Decision map',
      columns: ['The job', 'Use', 'Not'],
      rules: [
        {
          id: 'text',
          job: 'A typed answer in a form',
          use: 'TextField',
          not: 'Input',
        },
        {
          id: 'choice',
          job: 'One choice from two to five',
          use: 'RadioGroup',
          not: 'Select',
        },
        {
          id: 'submitted',
          job: 'An option sent with the form',
          use: 'Checkbox',
          not: 'Switch',
        },
        {
          id: 'instant',
          job: 'A setting that applies at once',
          use: 'Switch',
          not: 'Checkbox',
        },
        {
          id: 'save',
          job: 'A save, when the form stays open',
          use: 'Alert',
          not: 'Toast',
        },
        {
          id: 'delete',
          job: 'A question before deleting for good',
          use: 'AlertDialog',
          not: 'Dialog',
        },
      ],
      steps: [
        {
          id: 'brief',
          text: 'The brief describes a form. The agent has the docs, and no access to the component source.',
        },
        {
          id: 'text',
          text: 'A typed answer needs a label, a hint and an error, so it is a `TextField`, not a bare `Input`.',
          rule: 'text',
        },
        {
          id: 'choice',
          text: 'With three answers, a `RadioGroup` shows them all at once.',
          rule: 'choice',
        },
        {
          id: 'setting',
          text: 'The brief asked for a switch. This option is sent with the form, so the map says `Checkbox`.',
          rule: 'submitted',
        },
        {
          id: 'save',
          text: 'The form stays on screen after it is saved, so an `Alert` confirms it there.',
          rule: 'save',
        },
        {
          id: 'checks',
          text: 'The types, ESLint and Stylelint check the result before anyone reads it.',
        },
      ],
    },
  },
  lessons: {
    id: 'lessons',
    title: 'When an agent guesses, the docs are the bug',
    paragraphs: [
      'I test the documentation the way I would test an interface: I give a fresh agent a brief and the docs, and watch where it gets stuck. It has run four times. On 11 December an agent with only the Storybook MCP built a working form. On 14 December another one had the index and the manifest too. It used the right components and real props, and the types and the linting passed.',
      'Passing was the less useful part. Each place where an agent stumbled showed me something a person would have had to ask about.',
    ],
    fixes: {
      caption: 'What agents ran into, and what changed',
      columns: ['What happened', 'Why', 'The fix'],
      rows: [
        [
          'It saw code, with no advice on when to use it',
          'The MCP does not read the docs set in a story’s parameters',
          'Every description moved into the component’s JSDoc, which the MCP prints',
        ],
        [
          'Examples showed imports the app does not allow',
          'Stories imported their neighbours by relative path',
          'Every example now imports from the one entry point, as the app does',
        ],
        [
          'It could not find `SelectItem`',
          'The index listed components, but not their parts',
          '`llms.txt` names the parts of each compound component',
        ],
        [
          'It guessed the width of the form and when to move focus',
          'The form pattern never said',
          'The pattern now gives the layout, and its example shows when focus moves',
        ],
      ],
    },
    closing: [
      'All four fixes are in v0.11.0. The next run will show whether they hold.',
    ],
  },
  inspection: {
    id: 'inspection',
    title: 'An agent that inspects the system',
    paragraphs: [
      'In November and again in December, Claude Code inspected Nook UI with Brad Frost’s inspection skill. It goes through ten stations, from accessibility to agent access, and tags each finding with its evidence. What it cannot check, it has to mark as not inspected.',
    ],
    scores: {
      caption: 'Where the score moved most',
      columns: ['Station', '18 November', '14 December'],
      rows: [
        ['Figma, code and docs in step', '4 of 10', '7 of 10'],
        ['Feedback and adoption', '4 of 10', '7 of 10'],
        ['Coverage', '6 of 10', '8 of 10'],
        ['Agent access', '6 of 10', '8 of 10'],
        ['Overall', '65 of 100', '79 of 100'],
      ],
    },
    closing: [
      'Each inspection ends in a work order, and I decide what to take from it. Seven of the eight items from December are closed: screenshot tests went from 11 components to all 33, adoption now has a dated history, and the Figma drift check lives in the repository. The one still open is the screen reader test plan.',
      'The agent that helps build the system is also the one that scores it, so I treat the number as a starting point and the evidence as the result.',
    ],
  },
  quality: {
    id: 'quality',
    title: 'Tested like a product',
    paragraphs: [
      'In Storybook, every story is checked with axe in a real browser, alongside its interaction tests, and a single WCAG violation fails the run. Playwright compares screenshots of all 33 components with a baseline, so a token change that shifts a colour or a size fails too. GitHub Actions runs it all on every pull request, with linting, types, and the token and manifest checks.',
    ],
    stats: [
      { value: '33', label: 'components, in 22 patterns' },
      { value: '1,478', label: 'generated CSS tokens' },
      { value: '320', label: 'Storybook interaction and axe tests' },
      { value: '207', label: 'screenshot tests, over all 33 components' },
    ],
  },
  steps: {
    id: 'steps',
    title: '6 steps I would take starting a design system today',
    paragraphs: [
      'This is the order I would follow with what Nook UI has taught me. The second step is the one I would not have written a few years ago, and the one I would now never leave for later.',
    ],
    items: [
      {
        id: 'contract',
        title: 'Write the contract before the components',
        text: 'Start with tokens on three tiers, where each tier only references the one before it. Record the decisions that will outlive a pull request from the first day: what the source of truth is, how styles are written, and where the app may import from.',
      },
      {
        id: 'agent-readiness',
        title: 'Make it readable for agents',
        badge: 'Day 1',
        text: 'An agent may well be the first to use your design system, and it only knows what you wrote down. Put these in place while there is one component to describe, not thirty. Then give a fresh agent nothing but the docs and ask it to build something: where it guesses, the docs have a gap.',
        checklist: [
          {
            term: 'Agent rules',
            text: '`AGENTS.md` with the conventions, the boundaries and the checks to run',
          },
          {
            term: 'A manifest',
            text: 'each component’s props and accessibility notes, generated from the code',
          },
          {
            term: 'An index',
            text: '`llms.txt`, linking every component, pattern and foundation page',
          },
          {
            term: 'Structured docs',
            text: 'Markdown and JSDoc in one fixed order, with the import line included',
          },
          {
            term: 'Skills',
            text: 'repeatable tasks, such as an inspection, kept in the repository and pinned',
          },
          {
            term: 'A drift check',
            text: 'CI fails when any generated file falls behind the code',
          },
        ],
      },
      {
        id: 'accessibility',
        title: 'Let the compiler enforce accessibility',
        text: 'Make the mistake impossible to write: an icon-only button without a label should not compile. Then test what types cannot see, with axe on every story, contrast checks on every token pair, and keyboard journeys in a real browser.',
      },
      {
        id: 'patterns',
        title: 'Document recipes, not only parts',
        text: 'A list of components does not say how to build a page. Show patterns that combine them, each with the problem it solves, when to use it, and how the product uses it. They also save you from adding one more prop for every new layout.',
      },
      {
        id: 'measure',
        title: 'Measure adoption and health',
        text: 'Count which components the product imports and which legacy ones are left, and record it with every release. Add a regular inspection with a score. Both turn “the system is going well” into something you can check.',
      },
      {
        id: 'sync',
        title: 'Give design and code one source of truth',
        text: 'Choose which side leads, and make the other follow on purpose. For Nook UI the code leads: a script finds the tokens that drifted, every story links to its Figma node, and each pull request says whether the change reached Figma.',
      },
    ],
  },
};
