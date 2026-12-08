import type React from 'react';

import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary';
type IconMotion = 'nudge-down' | 'bounce';

const iconMotions: Record<IconMotion, string> = {
  'nudge-down':
    'motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5',
  bounce:
    'motion-safe:group-hover:animate-mail-bounce motion-safe:group-focus-visible:animate-mail-bounce',
};

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-pink text-text-primary hover:bg-pink/80',
    'dark:bg-blue-100 dark:text-blue-300 dark:hover:bg-blue-100/85',
  ),
  secondary: cn(
    'border-2 border-text-primary/70 text-text-primary hover:bg-warm-100/60',
    'dark:border-text-primary-dark/70 dark:text-text-primary-dark dark:hover:bg-white/10',
  ),
};

function buttonClassName(variant: ButtonVariant): string {
  return cn(
    'group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full',
    'text-sm font-medium transition-colors duration-200 touch-manipulation',
    'cursor-pointer focus-ring',
    variants[variant],
  );
}

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  icon?: LucideIcon;
  iconMotion?: IconMotion;
}

/** A link styled as a button: it navigates, so it stays an <a> */
export function ButtonLink({
  variant = 'primary',
  icon: Icon,
  iconMotion,
  className,
  children,
  ...props
}: ButtonLinkProps): React.JSX.Element {
  return (
    <a className={cn(buttonClassName(variant), className)} {...props}>
      {Icon && (
        <Icon
          size={16}
          aria-hidden="true"
          className={cn(
            'transition-transform duration-200 motion-reduce:transition-none',
            iconMotion && iconMotions[iconMotion],
          )}
        />
      )}
      {children}
    </a>
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

/** The same look for an action that stays on the page */
export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: ButtonProps): React.JSX.Element {
  return (
    <button
      type={type}
      className={cn(buttonClassName(variant), className)}
      {...props}
    />
  );
}
