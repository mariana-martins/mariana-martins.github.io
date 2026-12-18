import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

const DRAWER_CHUNK = /\/assets\/MargotsPicksDrawer-[\w-]+\.js$/;

test.describe('fun facts with motion on', () => {
  // The config defaults to reduced motion; this runs the full slide
  test.use({ reducedMotion: 'no-preference' });

  test('plays the old card out, then brings the next fact in', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');

    const firstQuestion = page.getByRole('button', { name: /Question:/ });
    const firstText = await firstQuestion.textContent();
    await firstQuestion.click();

    const next = page.getByRole('button', { name: 'Next fact' });
    await expect(next).toBeFocused();
    await next.click();

    const secondQuestion = page.getByRole('button', { name: /Question:/ });
    await expect(secondQuestion).toBeFocused();
    await expect(secondQuestion).not.toHaveText(firstText ?? '');
    await expect(page.getByRole('status')).toHaveText('1 of 6 revealed');
    expect(errors).toEqual([]);
  });
});

test.describe("Margot's Picks code", () => {
  test('is not downloaded until wanted, then opens the drawer', async ({
    page,
  }) => {
    const drawerRequests: string[] = [];
    page.on('request', (request) => {
      if (DRAWER_CHUNK.test(request.url())) {
        drawerRequests.push(request.url());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(drawerRequests).toEqual([]);

    const trigger = page.getByRole('button', { name: /Margot's Picks/ });
    await trigger.hover();
    await expect.poll(() => drawerRequests.length).toBe(1);

    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });
});

test.describe('featured project card', () => {
  test('only navigates from its links, not the card', async ({ page }) => {
    await page.goto('/');
    const title = page.locator('#project-design-system-title');
    const card = title.locator(
      'xpath=ancestor::div[contains(@class,"rounded-xl")][1]',
    );
    await card.scrollIntoViewIfNeeded();
    const box = await card.boundingBox();
    if (!box) {
      throw new Error('Featured card is not on screen');
    }

    // The description, away from the links
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
    await expect(page).toHaveURL(/\/$/);
    expect(await card.evaluate((el) => getComputedStyle(el).cursor)).toBe(
      'auto',
    );
  });

  test('opens the case study from its button', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', {
        name: 'Read the case study of Nook UI Design System',
      })
      .click();
    await expect(page).toHaveURL(/\/projects\/design-system\/$/);
  });

  test('opens the live Storybook from its own link', async ({ page }) => {
    await page.goto('/');
    const popup = page.waitForEvent('popup');
    await page
      .getByRole('link', { name: /Live Storybook for Nook UI Design System/ })
      .click();
    expect((await popup).url()).toContain(
      'mariana-martins.github.io/FitMySpace/',
    );
  });

  test('still opens GitHub from its own link', async ({ page }) => {
    await page.goto('/');
    const popup = page.waitForEvent('popup');
    await page
      .getByRole('link', { name: /Code on GitHub for Nook UI Design System/ })
      .click();
    expect((await popup).url()).toContain(
      'github.com/mariana-martins/FitMySpace',
    );
  });
});

test.describe('stat cards', () => {
  test('select number and label together, as one phrase', async ({ page }) => {
    await page.goto('/how-this-site-was-built/');
    const card = page
      .getByText('focus ring contrast (was 2.1:1)')
      .locator('xpath=ancestor::li[1]');
    await card.scrollIntoViewIfNeeded();
    const number = card.locator('[aria-hidden="true"] + span');
    const label = card.getByText('focus ring contrast (was 2.1:1)');
    const start = await number.boundingBox();
    const end = await label.boundingBox();
    if (!start || !end) {
      throw new Error('Stat card is not on screen');
    }

    // Drag from before the number to the end of the label
    await page.mouse.move(start.x + 1, start.y + start.height / 2);
    await page.mouse.down();
    await page.mouse.move(end.x + end.width - 1, end.y + end.height - 4, {
      steps: 8,
    });
    await page.mouse.up();

    const selected = await page.evaluate(() =>
      window.getSelection()?.toString().replace(/\s+/g, ' ').trim(),
    );
    expect(selected).toBe('6:1 focus ring contrast (was 2.1:1)');
  });

  test.describe('with motion on', () => {
    test.use({ reducedMotion: 'no-preference' });

    test('count up to their value only once they are on screen', async ({
      page,
    }) => {
      await page.goto('/projects/fit-my-space/');
      // The visible number sits beside the hidden copy that holds its width
      const number = page
        .getByText('unit and integration tests', { exact: true })
        .locator('xpath=ancestor::li[1]')
        .locator('[aria-hidden="true"] + span');

      // Far below the fold: still waiting at zero
      await expect(number).toHaveText('0');

      await number.scrollIntoViewIfNeeded();
      await expect(number).toHaveText('1,245');
    });
  });
});

test.describe('case study scenes', () => {
  const PAGES = ['/projects/design-system/', '/projects/fit-my-space/'];

  // The design system's diagram only moves on wide screens
  async function openScene(page: Page, path: string): Promise<void> {
    if (path === '/projects/design-system/') {
      await page.setViewportSize({ width: 1280, height: 800 });
    }
    await page.goto(path);
  }

  for (const width of [360, 768, 1023]) {
    test(`the design system diagram is a still picture at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/projects/design-system/');
      const scene = page.locator('figure[data-step]').first();
      await scene.scrollIntoViewIfNeeded();

      await expect(scene.getByText('Agent rules')).toBeVisible();
      await expect(scene.getByRole('button')).toHaveCount(0);
      await expect(scene.locator('svg.lucide-arrow-down:visible')).toHaveCount(
        3,
      );
    });
  }

  for (const path of PAGES) {
    test.describe(`${path} with motion on`, () => {
      test.use({ reducedMotion: 'no-preference' });

      test('waits for Play, pauses, and stops at the end', async ({ page }) => {
        await openScene(page, path);
        const scene = page.locator('figure[data-step]').first();
        await scene.scrollIntoViewIfNeeded();
        const last = (await scene.getAttribute('data-step')) ?? '';
        // Longer than one step: nothing moves on its own
        await page.waitForTimeout(2500);
        await expect(scene).toHaveAttribute('data-step', last);

        await scene.getByRole('button', { name: 'Play' }).click();
        await expect(scene).toHaveAttribute('data-step', '1');
        await scene.getByRole('button', { name: 'Pause' }).click();
        await page.waitForTimeout(2500);
        await expect(scene).toHaveAttribute('data-step', '1');

        await scene.getByRole('button', { name: 'Play' }).click();
        await expect(scene).toHaveAttribute('data-step', last, {
          timeout: 15_000,
        });
        // The last step can have smaller moves of its own
        await expect(scene.getByRole('button', { name: 'Play' })).toBeVisible({
          timeout: 10_000,
        });
      });

      // Endless animations each hold a compositor layer, and scrolling flickers
      test('leaves no animation running in the background', async ({
        page,
      }) => {
        await openScene(page, path);
        await page
          .locator('figure[data-step]')
          .first()
          .scrollIntoViewIfNeeded();
        expect(
          await page.evaluate(
            () =>
              document
                .getAnimations()
                .filter(
                  (animation) =>
                    animation.effect?.getComputedTiming().iterations ===
                    Infinity,
                ).length,
          ),
        ).toBe(0);
      });
    });

    test(`${path} with reduced motion shows each scene finished, moved by hand`, async ({
      page,
    }) => {
      await openScene(page, path);
      const scene = page.locator('figure[data-step]').first();
      await scene.scrollIntoViewIfNeeded();
      const last = Number(await scene.getAttribute('data-step'));
      expect(last).toBeGreaterThan(0);

      await expect(scene.getByRole('button', { name: 'Play' })).toBeHidden();
      await scene.getByRole('button', { name: 'Previous step' }).click();
      await expect(scene).toHaveAttribute('data-step', String(last - 1));
    });
  }
});

test('the Projects breadcrumb goes back to the project cards', async ({
  page,
}) => {
  await page.goto('/projects/fit-my-space/');
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'Projects' })
    .click();

  await expect(page).toHaveURL(/\/#projects-heading$/);
  const heading = page.locator('#projects-heading');
  await expect
    .poll(async () => Math.abs((await heading.boundingBox())?.y ?? Infinity))
    .toBeLessThan(50);
  // The browser's own ring, in a colour the site doesn't use
  await expect(heading).toBeFocused();
  await expect(heading).toHaveCSS('outline-style', 'none');
});

test.describe('table of contents', () => {
  const PAGES = [
    '/projects/design-system/',
    '/projects/working-with-ai-agents/',
    '/projects/fit-my-space/',
    '/how-this-site-was-built/',
  ];

  for (const path of PAGES) {
    test(`${path} goes to each section with the keyboard alone`, async ({
      page,
    }) => {
      await page.goto(path);
      const nav = page.getByRole('navigation', { name: 'On this page' });
      const button = nav.getByRole('button', { name: 'On this page' });
      const links = nav.getByRole('link');
      if (await button.isVisible()) {
        await expect(links).toHaveCount(0);
        await button.focus();
        await page.keyboard.press('Enter');
        await expect(button).toHaveAttribute('aria-expanded', 'true');
      }

      const count = await links.count();
      expect(count).toBeGreaterThan(5);
      for (let index = 0; index < count; index += 1) {
        const link = links.nth(index);
        const name = (await link.textContent()) ?? '';
        await link.focus();
        await page.keyboard.press('Enter');

        const heading = page.getByRole('heading', { level: 2, name });
        await expect(heading).toBeFocused();
        await expect(heading).toBeInViewport();
        await expect(page).toHaveURL(
          new RegExp(`#${await heading.getAttribute('id')}$`),
        );
        await expect(link).toHaveAttribute('aria-current', 'location');
      }
    });
  }

  for (const path of PAGES) {
    test(`${path} skips the introduction from "Skip to content"`, async ({
      page,
    }) => {
      await page.goto(path);
      await page.getByRole('link', { name: 'Skip to content' }).focus();
      await page.keyboard.press('Enter');

      const first = page.getByRole('heading', { level: 2 }).first();
      await expect(first).toBeFocused();
      await expect(first).toBeInViewport();
    });
  }

  test('stays beside the article on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/projects/design-system/');
    const nav = page.getByRole('navigation', { name: 'On this page' });
    const lastLink = nav.getByRole('link').last();
    await expect(nav.getByRole('button')).toBeHidden();

    await lastLink.click();
    await expect(lastLink).toBeInViewport();
    const main = await page.getByRole('main').boundingBox();
    const box = await lastLink.boundingBox();
    expect(box?.x).toBeGreaterThan((main?.x ?? 0) + (main?.width ?? 0));
  });
});

test('the email button in "Let’s talk" copies the address and says so', async ({
  page,
}) => {
  await page.goto('/');
  const contact = page.getByRole('region', { name: 'Let’s talk' });
  // Matches both labels: the name changes on click
  const button = contact.getByRole('button', { name: /email/i });
  const width = (await button.boundingBox())?.width;

  await button.click();

  await expect(
    contact.getByRole('button', { name: 'Email copied' }),
  ).toBeVisible();
  // Both labels share a cell, so the confirmation never resizes the button
  expect((await button.boundingBox())?.width).toBe(width);
  await expect(
    page.locator('[aria-live="polite"]', {
      hasText: 'Email address copied to the clipboard',
    }),
  ).toHaveCount(1);
  await expect(contact.getByRole('button', { name: 'Copy email' })).toBeVisible(
    { timeout: 4000 },
  );

  // Pasted, because WebKit never lets a page read the clipboard
  await page.evaluate(() => {
    const field = document.createElement('textarea');
    document.body.append(field);
    field.focus();
  });
  await page.keyboard.press('ControlOrMeta+V');
  await expect(page.locator('body > textarea')).toHaveValue(/^\S+@\S+$/);
});

test.describe('header name scramble', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('swaps the phrase without shifting the page', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const shifts: number[] = [];
      Object.assign(window, { shifts });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as PerformanceEntry[] &
          Array<{ value: number; hadRecentInput: boolean }>) {
          if (!entry.hadRecentInput) {
            shifts.push(entry.value);
          }
        }
      }).observe({ type: 'layout-shift' });
    });
    const heading = page.getByRole('heading', { level: 1 });
    const before = await heading.boundingBox();

    // The visible frame; the hidden copies only reserve the space
    const shown = heading.locator('[data-scramble-display]');
    await heading.hover();
    await expect(shown).toHaveText('I LOVE TIRAMISU');
    await expect(shown).toHaveText('Mariana Martins Menezes', {
      timeout: 4000,
    });
    // Safari sends a late hover for a replaced node; the pointer hasn't moved
    await page.waitForTimeout(600);
    await expect(shown).toHaveText('Mariana Martins Menezes');

    expect(await heading.boundingBox()).toEqual(before);
    expect(
      await page.evaluate(
        () => (window as unknown as { shifts: number[] }).shifts,
      ),
    ).toEqual([]);
  });
});
