import type { Page } from '@playwright/test';
import { platform } from 'node:os';

/**
 * Tabs through the page and diffs focused vs blurred screenshots; only pixels
 * that change by 3:1 count as the indicator (WCAG 2.4.13).
 */

export interface WeakFocusIndicator {
  element: string;
  changedPixels: number;
  requiredPixels: number;
}

const FOCUS_CHANGE_RATIO = 3;
const MAX_TAB_STOPS = 80;
/** Room around the element for the ring and its offset */
const RING_MARGIN_PX = 16;

const NO_TRANSITIONS_CSS = `
  *, *::before, *::after { transition: none !important; }
`;

export async function findWeakFocusIndicators(
  page: Page,
): Promise<WeakFocusIndicator[]> {
  const noTransitions = await page.addStyleTag({ content: NO_TRANSITIONS_CSS });
  const weak: WeakFocusIndicator[] = [];
  const isWebKit = page.context().browser()?.browserType().name() === 'webkit';
  // On a Mac, Safari's plain Tab skips links; Option+Tab visits them all
  const tabKey = isWebKit && platform() === 'darwin' ? 'Alt+Tab' : 'Tab';
  let visited = 0;

  for (let stop = 0; stop < MAX_TAB_STOPS; stop++) {
    await page.keyboard.press(tabKey);

    const target = await page.evaluate((margin) => {
      const active = document.activeElement;
      if (!active || active === document.body) {
        return null;
      }
      // WebKit on Linux scrolls to the focused element late: measured too soon,
      // it is still off screen
      active.scrollIntoView({ block: 'center', behavior: 'instant' });
      // A link that wraps has one box, and one ring, per line
      const boxes = [...active.getClientRects()];
      const name =
        active.getAttribute('aria-label') ??
        active.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40) ??
        '';
      const bounds = active.getBoundingClientRect();
      const left = Math.max(0, Math.floor(bounds.left - margin));
      const top = Math.max(0, Math.floor(bounds.top - margin));
      return {
        // Only the area around the element: whole screenshots time out in CI
        clip: {
          x: left,
          y: top,
          width: Math.min(window.innerWidth, bounds.right + margin) - left,
          height: Math.min(window.innerHeight, bounds.bottom + margin) - top,
        },
        element: `${active.tagName.toLowerCase()}: ${name}`,
        // Rings on neighbouring lines overlap, so never more than one ring
        // around the whole element
        requiredPixels: Math.round(
          Math.min(
            boxes.reduce((sum, box) => sum + 2 * (box.width + box.height), 0),
            2 * (bounds.width + bounds.height),
          ),
        ),
      };
    }, RING_MARGIN_PX);

    if (target === null) {
      break;
    }
    visited++;
    const { clip, ...indicator } = target;

    const focused = await page.screenshot({
      clip,
      scale: 'css',
      animations: 'disabled',
    });
    const active = await page.evaluateHandle(() => document.activeElement);
    await active.evaluate((element) => (element as HTMLElement).blur());
    const blurred = await page.screenshot({
      clip,
      scale: 'css',
      animations: 'disabled',
    });
    await active.evaluate((element) => (element as HTMLElement).focus());
    await active.dispose();

    const changedPixels = await page.evaluate(countChangedPixels, {
      focused: focused.toString('base64'),
      blurred: blurred.toString('base64'),
      ratio: FOCUS_CHANGE_RATIO,
    });

    if (changedPixels < indicator.requiredPixels) {
      weak.push({ ...indicator, changedPixels });
    }
  }

  await noTransitions.evaluate((element) => (element as Element).remove());

  // Without this, a browser whose Tab key skips links would pass unchecked
  const focusable = await page.evaluate(
    () =>
      [
        ...document.querySelectorAll(
          'a[href], button, summary, [tabindex="0"]',
        ),
      ].filter(
        (element) => element.checkVisibility() && !element.closest('[inert]'),
      ).length,
  );
  if (visited < focusable) {
    throw new Error(
      `Tab reached ${visited} of ${focusable} focusable elements`,
    );
  }
  return weak;
}

// Runs inside the browser: no imports or module scope
async function countChangedPixels({
  focused,
  blurred,
  ratio,
}: {
  focused: string;
  blurred: string;
  ratio: number;
}): Promise<number> {
  const read = async (png: string): Promise<Uint8ClampedArray> => {
    const image = new window.Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) {
      return new Uint8ClampedArray();
    }
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, image.width, image.height).data;
  };

  const [before, after] = await Promise.all([read(blurred), read(focused)]);

  const channel = (value: number): number => {
    const normalised = value / 255;
    return normalised <= 0.03928
      ? normalised / 12.92
      : ((normalised + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (data: Uint8ClampedArray, index: number): number =>
    0.2126 * channel(data[index]) +
    0.7152 * channel(data[index + 1]) +
    0.0722 * channel(data[index + 2]);

  let changed = 0;
  for (let index = 0; index < after.length; index += 4) {
    const first = luminance(before, index);
    const second = luminance(after, index);
    const contrast =
      (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    if (contrast >= ratio) {
      changed++;
    }
  }
  return changed;
}

/**
 * The lowest contrast between the focus ring colour and any pixel of the bare
 * page background, the number the build page quotes.
 */
export async function measureFocusRingContrast(page: Page): Promise<number> {
  const bare = await page.addStyleTag({
    content: 'body * { visibility: hidden !important; }',
  });
  const background = await page.screenshot({
    fullPage: true,
    scale: 'css',
    animations: 'disabled',
  });
  await bare.evaluate((element) => (element as Element).remove());

  return page.evaluate(lowestContrastAgainst, background.toString('base64'));
}

// Runs inside the browser: no imports or module scope
async function lowestContrastAgainst(png: string): Promise<number> {
  const probe = document.createElement('span');
  probe.style.color = 'var(--color-focus)';
  document.body.append(probe);
  const ring = window
    .getComputedStyle(probe)
    .color.match(/[\d.]+/g)
    ?.slice(0, 3)
    .map(Number);
  probe.remove();
  if (!ring) {
    return 0;
  }

  const image = new window.Image();
  image.src = `data:image/png;base64,${png}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) {
    return 0;
  }
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, image.width, image.height).data;

  const channel = (value: number): number => {
    const normalised = value / 255;
    return normalised <= 0.03928
      ? normalised / 12.92
      : ((normalised + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (red: number, green: number, blue: number): number =>
    0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);

  const ringLuminance = luminance(ring[0], ring[1], ring[2]);
  let lowest = Infinity;
  for (let index = 0; index < pixels.length; index += 4) {
    const pixel = luminance(
      pixels[index],
      pixels[index + 1],
      pixels[index + 2],
    );
    const contrast =
      (Math.max(ringLuminance, pixel) + 0.05) /
      (Math.min(ringLuminance, pixel) + 0.05);
    lowest = Math.min(lowest, contrast);
  }
  return lowest;
}
