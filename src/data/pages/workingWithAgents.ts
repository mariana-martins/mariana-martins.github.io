import { PATHS } from '@/constants';
import type { AgentsCaseStudy } from '@/types';

export const workingWithAgents: AgentsCaseStudy = {
  eyebrow: 'Behind the scenes',
  title: 'Working with AI agents',
  lead: 'Nook UI, my React design system, is built with a small team of AI agents. Some run in the cloud, some on my own Mac. I write the rules and check what comes back. This is the story of how we learned to work together.',
  role: 'Planning, rules, prompts and the final review',
  builtWith: 'Claude Code, Antigravity, MLX-Serve, Storybook MCP, Figma MCP',
  updated: '2026-12-17',
  links: [
    { label: 'Meet the design system', href: PATHS.designSystem },
    {
      label: 'Read the real AGENTS.md',
      href: 'https://github.com/mariana-martins/FitMySpace/blob/main/AGENTS.md',
    },
  ],
  intro: {
    id: 'intro',
    title: 'From one chat to a small team',
    paragraphs: [
      `Nook UI is a React design system, and [Fit My Space](${PATHS.fitMySpace}), a search app for home organisation products, is built on it. Both are one-person projects, at least on paper.`,
      'It started small, with me asking Gemini one question after another. Then a coding agent generated the first tokens, and by November agents were helping me build most of the components. Somewhere along the way I stopped asking questions and started handing out jobs.',
      'Working with agents turned out to be a lot like working with people. They do better when each job goes to the right one, when the brief is clear, and when the rules are written down where everyone can find them. And someone still has to check the result. This page covers all of it, from picking a model to testing the docs on an agent that has never seen the project.',
    ],
  },
  models: {
    id: 'models',
    title: 'Choosing the right model for each task',
    paragraphs: [
      'No single model is the best at everything, so I split the work by what each one does well. Antigravity and Claude both help me plan. Most of the design system’s written plan, `PLANNING.md`, came from Antigravity, because I like the way it approaches a plan, and Claude added to it as the system grew. Claude, these days Opus 5.5, also writes most of the documentation and reviews the code. Smaller models, running on my own Mac, write many of the first drafts.',
      'The split saves tokens, too. Before an agent writes a single line, it reads the plan, the docs, the existing code and its tests, and a cloud model counts every word of it. When a local model does that reading, there is no token bill. That leaves more of Claude’s budget for the planning, the documentation and the reviews.',
    ],
    appetite: {
      read: { count: 86, label: 'What my local models read' },
      written: { count: 1, label: 'What they write' },
      caption:
        'For every token they write, my local models read about 86. Coding is mostly homework. Counted by MLX-Serve across all my projects, up to 17 December.',
    },
  },
  jobs: {
    id: 'jobs',
    title: 'Who does what',
    paragraphs: [
      'After a few weeks, everyone had found their place. It looks a bit like a small studio, except that only one of us drinks coffee.',
    ],
    table: {
      caption: 'From the first idea to the merge',
      jobs: [
        {
          job: 'Planning',
          who: ['antigravity', 'claude'],
          text: 'Help me turn an idea into a written plan and a brief, before there is any code.',
        },
        {
          job: 'First draft',
          who: ['local'],
          text: 'Writes the component, its styles, tests and stories from that plan. Nothing is committed until I have reviewed it.',
        },
        {
          job: 'Docs lookup',
          who: ['storybook'],
          text: 'Gives any agent the real props, examples and usage notes of a component, so it doesn’t have to guess.',
        },
        {
          job: 'Code review',
          who: ['claude'],
          text: 'Looks for bugs and gaps in the draft, then fixes the ones I choose.',
        },
        {
          job: 'Figma sync',
          who: ['claude', 'figma'],
          text: 'Updates the components and variables in Figma from the code. My free plan allows about 20 calls a month, so each one has to count.',
        },
        {
          job: 'Docs test',
          who: ['fresh'],
          text: 'An agent that has never seen the project builds a screen using only the documentation. Where it has to guess, the docs are missing something.',
        },
        {
          job: 'Final review',
          who: ['me'],
          text: 'I open the page, check the code and decide what gets merged.',
        },
      ],
    },
  },
  prompts: {
    id: 'prompts',
    title: 'Writing better prompts for local models',
    paragraphs: [
      'A local model has to fit in my Mac’s memory, together with everything it reads. That limits me to models much smaller than Opus 5.5. They can write good code, but they need more direction. When my prompt leaves something out, Opus usually works out what I meant. A small model tends to guess, or to open file after file looking for the answer.',
      'I learned this with the pagination component. My prompt was one sentence long. After more than an hour of reading files, the model had nothing I could use, so I stopped it and started again. Since then, my prompts say three things: where to start, which documents to follow and when to stop. Here is that first prompt next to a later one, both translated from Portuguese.',
    ],
    notes: {
      before: {
        title: '20 November: one sentence',
        text: 'I merged the new branch. Can you create another one and migrate one more component: Pagination?',
      },
      after: {
        title: '30 November: clear directions',
        parts: [
          {
            label: 'Where to start',
            text: 'Update origin/main with the code I just merged, then create a new branch to migrate EmptyState.',
          },
          {
            label: 'What to follow',
            text: 'Follow the plan in docs/migration-plan.md, and use src/PLANNING.md as a guide too. Don’t forget to update the docs.',
          },
          {
            label: 'When to stop',
            text: 'Don’t commit anything before I review the code.',
          },
        ],
      },
    },
  },
  rules: {
    id: 'rules',
    title: 'Teaching agents the rules with AGENTS.md',
    paragraphs: [
      'An agent can write a component in minutes. Writing the thirtieth one so that it still matches the first is the hard part, because every session starts from zero. The agent doesn’t remember the spacing we agreed on yesterday, how we name things or what our focus ring looks like.',
      'So the repository remembers for it, in a file called `AGENTS.md`. Think of it as the welcome pack for a very fast colleague who forgets everything overnight. It describes the architecture, the files each component needs, the token and accessibility rules, and the checks to run before saying “done”. It also names a role model to copy: `Button`.',
      'The file covers how we work together, too. One section is literally called “Working with Mariana”.',
    ],
    rulesCaption:
      'From the real `AGENTS.md`, shortened. I promise I’m nicer in person.',
    closing: [
      'I couldn’t have written this file on day one, because many of its rules began as a correction. The `Link` component is a good example. Its underline is animated, and I asked for a way to turn that off. The agent added an `animated` prop and updated the CSS and the stories, but left the tokens alone without a word. “Shouldn’t the tokens change too?” I asked.',
      'The question showed that a rule was missing. Nothing in the file said when a variant needs tokens of its own. Now it does: every value in a component comes from a token, and a variant that only switches something on or off is a prop that reuses the tokens already there. The next agent reads that before it writes the next variant.',
      'That became the routine. I find a problem in review, we fix it, and the reason goes into `AGENTS.md`. When a rule can be checked by a machine, it becomes a test or a lint rule as well, because even an agent that has read the rules can miss one. Each correction makes the next component a little faster to review, and that is where the speed comes from.',
    ],
  },
  docs: {
    id: 'docs',
    title: 'Documentation for people and AI agents',
    paragraphs: [
      'An agent that can’t find the right component does what many of us would do at 5 pm on a Friday: it makes one up. So everything an agent might ask has one home in the repository and, where possible, a check that keeps the answer honest.',
    ],
    sources: {
      caption: 'What agents ask, and where they look',
      columns: ['The agent asks', 'Where it looks', 'What keeps it true'],
      rows: [
        [
          'What are the rules here?',
          '`AGENTS.md`. Every other rules file just points to it',
          'It’s the only one I edit. If two rules disagree, this one wins',
        ],
        [
          'Which components exist?',
          '`llms.txt` and `manifest.json`, an index written for agents',
          'They are generated from the code, and CI fails when they fall behind',
        ],
        [
          'How do I use this one?',
          'The Storybook MCP, or the same docs from the command line',
          'It shows the component’s own docs, props and examples, not a copy',
        ],
        [
          'Which token do I need?',
          'The Token Reference, with the value and purpose of each one',
          'It’s generated too, and Stylelint rejects any name that isn’t there',
        ],
        [
          'How do I review the system?',
          'Skills in `.agents/skills`',
          'The two inspection skills are pinned by hash',
        ],
      ],
    },
    choosing: [
      'Knowing what exists is only half of it. An agent also has to pick the right component, so the docs say when to use each one and when to choose another. `Switch`, for example, is for a setting that applies immediately. In a form with a Save button, its docs send you to `Checkbox`.',
      'Sometimes the question is “why is it like this?”. I have a background in History, so I’m fond of a good archive. The big decisions are kept in the repository as Architecture Decision Records (ADRs): what we chose, why, and what it costs. Claude drafts them and I review them. When I change my mind, a new record replaces the old one, but the old one stays. So an agent that wonders why there is no Tailwind can read the answer instead of installing it again.',
    ],
  },
  docsTest: {
    id: 'docs-test',
    title: 'Testing the docs with a brand-new agent',
    paragraphs: [
      'How do I know whether the docs are good enough? I test them on an agent that has never seen the project. Claude Code starts a second agent with an empty context and gives it a brief, such as building an account settings form and a product grid. In the first runs, its only source was the Storybook MCP, which lists the components and returns the props, usage notes and examples of each one. The source code was off limits.',
      'The most useful part of the brief is about guessing. When the docs don’t answer a question, the agent may guess, but it has to mark the guess in the code. At the end, it reports which props it found in the docs and which ones it made up.',
    ],
    briefCaption:
      'The brief from the first runs, shortened. Claude Code wrote it for the other agent.',
    closing: [
      'Then comes the marking. The generated files go into the project just long enough to run TypeScript, ESLint and Stylelint, and the code is compared with the real components. Every guess and every error points to something the docs didn’t explain.',
      'The first run failed. The agent guessed many of the props and hard-coded most of the sizes. The problem was where the documentation lived. The usage notes were in each story’s `parameters.docs`, which Storybook shows to people and its MCP ignores. They now live in the JSDoc comment above each component, which both of them read.',
      'The second run took 24 MCP calls instead of 40, with almost no guessed props. But the agent invented four of the five tokens in its CSS, and the browser says nothing when a CSS variable doesn’t exist. The token pages built their lists at runtime, so the MCP never saw a single name. Now a Token Reference page is generated together with the tokens. In the third run, all six tokens were real.',
      'The latest run, on 14 December, had a new brief, a room preferences form, and a few more sources: `AGENTS.md`, `llms.txt` and `manifest.json`. The code passed all three checks. The agent even questioned the brief, which asked for a `Switch` where the docs recommend a `Checkbox`. It still got stuck in places: some examples used import paths that the app doesn’t allow, the index didn’t mention `SelectItem`, and nothing said how wide a form should be.',
      'It’s tempting to blame the robot. But a new teammate would have got stuck on the very same things, and been too polite to tell me. So I fixed the docs, not the agent. Those fixes are in v0.11.0, and the next run will show whether they work.',
    ],
  },
  wrapUp: {
    id: 'wrap-up',
    title: 'Still a one-person project, on paper',
    paragraphs: [
      'So that’s the team. Antigravity and Claude help with the plan, a local model writes the first draft, Claude reviews it, and an agent that has never seen the project tells me whether the docs make sense.',
      'The models will keep changing, and some already have. What stays is everything around them: a clear brief, the rules in `AGENTS.md`, docs that people and agents can both read, and checks that never get tired. All of it lives in the repository, so the next model can pick up where the last one stopped.',
      'My part has changed as well. I write less of the code myself and spend more time deciding what to build, explaining it clearly and checking what comes back.',
    ],
  },
};
