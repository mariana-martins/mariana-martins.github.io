import homePage from '@/assets/fitmyspace/home.webp';
import baskets from '@/assets/fitmyspace/product-baskets.webp';
import deskOrganiser from '@/assets/fitmyspace/product-desk-organiser.webp';
import shoeRack from '@/assets/fitmyspace/product-shoe-rack.webp';
import spiceRack from '@/assets/fitmyspace/product-spice-rack.webp';
import products from '@/assets/fitmyspace/products.webp';
import { PATHS } from '@/constants';
import type { FitMySpaceCaseStudy } from '@/types';

export const fitMySpace: FitMySpaceCaseStudy = {
  eyebrow: 'Case study',
  title: 'Fit My Space',
  lead: 'A search engine for people who get excited about drawer dividers. It finds home organisation products by room and by store, so tidying a bedroom or a pantry starts with one search instead of ten open tabs. The long-term idea is to partner with stores and show their real products. For now, it’s live with a sample catalogue.',
  role: 'Design and frontend, end to end',
  builtWith:
    'Next.js, TypeScript, CSS Modules, TanStack Query, Zod, MSW, Playwright, Claude Code, MLX-Serve, FLUX.2 [klein], GitHub Actions, Vercel',
  updated: '2026-12-17',
  links: [
    { label: 'Try the app', href: 'https://fitmyspace.vercel.app/' },
    { label: 'Meet the design system', href: PATHS.designSystem },
    {
      label: 'Code on GitHub',
      href: 'https://github.com/mariana-martins/FitMySpace',
    },
  ],
  product: {
    id: 'product',
    title: 'A working search over a sample catalogue',
    paragraphs: [
      'Please don’t fall in love with the shoe rack. It doesn’t exist 😂 Until there are partners on board, the 20 products are sample data, the store names are only labels, and the footer of every page says so.',
      'Everything else is real. You can search, filter by room or store, open a product, check its measurements and share a link to exactly what you found.',
    ],
    figure: {
      caption:
        'The home page, built from Nook UI from the search field to the last product card.',
      image: {
        src: homePage,
        alt: 'The Fit My Space home page: the heading “Everything in its place.”, a search field, room filters from Kitchen to Laundry, a store filter, and the first four of 20 products, each with an image, room, store, size and price.',
        width: 1280,
        height: 1060,
      },
    },
  },
  search: {
    id: 'search',
    title: 'How the search works',
    paragraphs: [
      'Every search lives in the URL. When you type a word, choose a room or pick a store, the app changes the address instead of hiding the choice in React state. That’s why you can bookmark a search, send it to a friend or undo it with the Back button.',
    ],
    url: {
      origin: 'fitmyspace.vercel.app',
      parts: [
        {
          name: 'query',
          value: 'organizer',
          text: 'The words to look for in the name and the description.',
        },
        { name: 'room', value: 'kitchen', text: 'One of nine rooms.' },
        { name: 'store', value: '5', text: 'The store, by its id.' },
      ],
      caption: 'A real search. Go on, click it.',
    },
    validation: [
      'Anyone can edit a URL, though, so the app doesn’t trust it. Zod checks every part before it is used, and a bad value falls back to a sensible one. A room that doesn’t exist is ignored, page -1 becomes page 1, and nobody can ask for a million products at once.',
    ],
    codeCaption:
      'Simplified from `parseSearchFilters.ts`. Each `catch` is what happens when the URL makes no sense.',
    closing: [
      'Zod checks what comes back from the API as well, so a product without a price causes an error the app can handle, not a strange card on the page. The TypeScript types come from the same schemas, which means the types and the checks can’t disagree.',
      'The server starts the search as soon as the request arrives and streams the results in, so the page can appear before they are ready. TanStack Query then passes them to the browser, which doesn’t have to fetch them again.',
      'And where do the products come from, with no real store behind the app? From one small data layer that reads the sample catalogue. The API routes use it, and so does MSW (Mock Service Worker), which answers the requests while I develop on my machine. Both give the same results, with the same filters and the same order. When real product data arrives, that layer is the part to replace, and the search page can stay as it is.',
    ],
  },
  pictures: {
    id: 'pictures',
    title: 'Generating 20 product images with AI',
    paragraphs: [
      'Real shops own their product photos, so borrowing them was out of the question. For a while every product was a grey placeholder, which is not how you make anyone dream about a tidy pantry.',
      'So I made my own, with FLUX.2 [klein], an image model running on my Mac. A local language model wrote one prompt per product. They all ask for the same soft daylight, square crop and calm mood, so 20 separate pictures look like they belong in one shop.',
      'It wasn’t always love at first prompt. Take the under-sink organiser. The first try came back as an ordinary cupboard with things in it. The second was just a shelf. For the third, the prompt described the sink, the pipe and the wire baskets around them, and the model finally understood where it was.',
    ],
    figure: {
      caption:
        'The whole catalogue, made on my Mac. The organiser under the sink, first in the second row, took three tries.',
      image: {
        src: products,
        alt: 'A grid of 20 AI-generated product images in soft daylight, among them stacked pantry boxes, rainbow drawer dividers, a spice rack, an organiser under a sink, woven baskets, a garage wall with tools and a tall shoe rack.',
        width: 1280,
        height: 1021,
      },
    },
  },
  workflow: {
    id: 'workflow',
    title: 'Migrating to Nook UI without breaking the app',
    paragraphs: [
      'The app already worked when I started moving it to Nook UI, and I wanted it to keep working the whole way through. So I treated it like renovating a house you still live in: one room at a time, and never turn off the water.',
      'The plan came first, in Markdown. Then a model took each job, and nothing moved in until it had passed its checks.',
    ],
    scene: {
      caption:
        'A sketch of the search page. Dashed parts are the first version of the app, and green parts are built from Nook UI. The steps come from [the migration plan](https://github.com/mariana-martins/FitMySpace/blob/main/docs/migration-plan.md) and the Git history. For the models, I matched the dates with MLX-Serve’s usage log and my Claude Code sessions.',
      planTitle: 'From plan to live',
      modelsTitle: 'The models',
      models: [
        { id: 'claude', name: 'Claude Code', role: 'Cloud' },
        { id: 'flash', name: 'Qwen3.8-Flash-Next', role: 'Local' },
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
          text: 'The plan is written first.',
        },
        {
          id: 'drop-ins',
          task: 'Swap the drop-ins',
          text: 'Small parts first: breadcrumbs, badges, pagination.',
          models: ['claude', 'qwen', 'swift'],
        },
        {
          id: 'forms',
          task: 'Replace the form controls',
          text: 'Then the search field, the buttons and the select.',
          models: ['claude', 'qwen', 'swift'],
        },
        {
          id: 'page-parts',
          task: 'Rebuild the page parts',
          text: 'Then navigation, filters, product cards and footer.',
          models: ['claude', 'flash', 'qwen', 'swift', 'qwen-4'],
        },
        {
          id: 'layout',
          task: 'Move the layout',
          text: 'The page layout goes last.',
          models: ['claude', 'qwen-4'],
        },
        {
          id: 'styles',
          task: 'Remove Tailwind',
          text: 'CSS Modules that read the tokens replace Tailwind.',
          models: ['claude'],
        },
        {
          id: 'images',
          task: 'Generate the product images',
          text: 'FLUX.2 draws 20 product images on my machine.',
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
    title: 'One component per pull request',
    paragraphs: [
      'The house rule was simple: one old component per pull request, replaced across the whole app and deleted on the way out. No “I’ll clean that up later”. We all know how that ends.',
      'Most of them ran as a relay. A local model wrote the draft, Claude reviewed it, and I chose what to fix before it merged. The safety net was there before any of them started: Playwright tests for search, filters, pagination and the not-found page. They look for roles and names, the way a person would, so they kept working while everything underneath them changed.',
      'When an old screen and the design system disagreed, I didn’t bend the design system to fit. If something was missing, it got a pull request of its own. That’s how I met a badge that stretched to fill its whole column. Very confident, for a badge.',
      'Not everything moved out, though. Nook UI doesn’t think: it holds no app state and fetches nothing. So the parts with a brain, such as the ones that read the URL or the search results, stayed in the app and got a new wardrobe.',
    ],
    outcome: {
      caption: 'Before and after',
      rows: [
        { what: 'Old components', before: '14', after: '0' },
        { what: 'Nook UI components', before: '0 of 32', after: '19 of 33' },
        {
          what: 'Styling',
          before: 'Tailwind utilities',
          after: 'CSS Modules that read the tokens',
        },
        {
          what: 'Product images',
          before: 'Grey placeholders',
          after: '20 pictures, made on my Mac with AI',
        },
      ],
    },
    closing: [
      'Tailwind was the last to leave. It had served the app well, but once Nook UI was in place there were two sets of rules in the same house. Tailwind has its own sizes, spacing and typography, and by then I had mine. As long as both were there, nothing stopped someone from using a Tailwind text class instead of the typography from the design system. They even argued with each other: four times during the migration, a Tailwind class did nothing, because the CSS Modules always won.',
      'So the app moved to CSS Modules too, in four pull requests. I compared the pages before and after, at four widths from phone to desktop, and they matched pixel for pixel. Weeks of work, and nobody could tell. Best compliment a renovation can get.',
    ],
  },
  quality: {
    id: 'quality',
    title: 'Testing the app the way people use it',
    paragraphs: [
      'On every pull request, Playwright uses the app like a person would: in Chromium, with only the keyboard in WebKit, and at phone size. It even runs a search that the server never answers, to make sure “Try again” is there when you need it.',
      'Unit, integration and accessibility tests run beside it, and the main branch only opens its door once five CI jobs are green.',
    ],
    stats: [
      { value: '1,245', label: 'unit and integration tests' },
      { value: '19', label: 'design system components in use' },
      { value: '0', label: 'legacy components left' },
      { value: '20', label: 'AI-generated product images' },
    ],
  },
  wrapUp: {
    id: 'wrap-up',
    title: 'Everything in its place',
    paragraphs: [
      'Fit My Space started with a small problem: finding the right basket shouldn’t take ten open tabs. Now one search covers every room and every store in the catalogue, and the whole search fits in a link you can send to a friend.',
      'Behind that search, the app swapped its old components for Nook UI and left Tailwind behind, and it kept working the whole way through. There was no secret to it: a written plan, one component at a time, and tests that use the page the way a person does. Nook UI got something out of it, too. A component can look perfect in Storybook, but it takes a real page to find the badge that fills a whole column.',
      'What’s missing is the one thing I can’t generate on my Mac: real stores with real products. When they arrive, there is a single data layer to replace. Until then, sorting and favourites are next on the list, for the truly committed organisers.',
    ],
  },
};
