import type React from 'react';
import { useEffect, useState } from 'react';

import { Button, type ButtonVariant } from '@components/ButtonLink/ButtonLink';
import { Check, Copy } from 'lucide-react';

import { data } from '@/data';
import { cn } from '@/lib/cn';

const CONFIRMATION_MS = 2000;
const IDLE_LABEL = 'Copy email';
const COPIED_LABEL = 'Email copied';

type Status = 'idle' | 'copied' | 'failed';

// The older route, for pages not served over https: copy a selected hidden field
function copyWithSelection(text: string): boolean {
  const { document } = window;
  const focused = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  // Read-only keeps the phone keyboard from opening
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, text.length);
  let copied: boolean;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  // Selecting the field took focus from the button
  if (focused instanceof HTMLElement) {
    focused.focus();
  }
  return copied;
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    // Undefined outside a secure context, e.g. the dev server opened by IP
    await window.navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithSelection(text);
  }
}

/** Copies the email address, then confirms in its own label and icon */
export function CopyEmailButton({
  variant = 'primary',
}: {
  variant?: ButtonVariant;
}): React.JSX.Element {
  const [status, setStatus] = useState<Status>('idle');
  // The first render must not animate, only the swaps a click causes
  const [hasSwapped, setHasSwapped] = useState(false);

  useEffect(() => {
    if (status !== 'copied') {
      return undefined;
    }
    const timeout = window.setTimeout(() => setStatus('idle'), CONFIRMATION_MS);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy(): Promise<void> {
    const copied = await writeToClipboard(data.contact.email);
    setHasSwapped(true);
    setStatus(copied ? 'copied' : 'failed');
  }

  const copied = status === 'copied';
  const Icon = copied ? Check : Copy;
  const label = copied ? COPIED_LABEL : IDLE_LABEL;
  const swapIn = hasSwapped && 'motion-safe:animate-swap-in';

  return (
    <>
      <span className="relative inline-flex">
        <Button variant={variant} onClick={() => void copy()}>
          <Icon
            key={label}
            size={16}
            aria-hidden="true"
            className={cn(
              'shrink-0 transition-transform duration-200 motion-reduce:transition-none',
              'motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110',
              swapIn,
            )}
          />
          {/* Both labels hold the same cell, so the button never changes width */}
          <span className="grid">
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1"
            >
              {IDLE_LABEL}
            </span>
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1"
            >
              {COPIED_LABEL}
            </span>
            <span key={label} className={cn('col-start-1 row-start-1', swapIn)}>
              {label}
            </span>
          </span>
        </Button>
        {status === 'failed' && (
          // Floats under the button, so nothing on the page moves to make room
          <span
            data-email-fallback
            className={cn(
              'tooltip-surface absolute left-0 top-full z-10 mt-2',
              'whitespace-nowrap select-all motion-safe:animate-swap-in',
            )}
          >
            {data.contact.email}
          </span>
        )}
      </span>
      <span aria-live="polite" className="sr-only">
        {copied && 'Email address copied to the clipboard'}
        {status === 'failed' &&
          `Could not copy. The email address is ${data.contact.email}`}
      </span>
    </>
  );
}
