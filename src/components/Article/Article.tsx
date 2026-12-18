import React from 'react';

import { CountUp } from '@components/CountUp/CountUp';

import { cn } from '@/lib/cn';
import { sectionHeadingId } from '@/lib/sectionHeadingId';
import type { CodeLine, Figure, FigureImage, Paragraph, Stat } from '@/types';

export function ArticleHeader({
  eyebrow,
  title,
  lead,
  divider = true,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  divider?: boolean;
  children?: React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      className={cn(
        'flex flex-col gap-8 pb-10',
        divider && 'border-b-dashed-custom',
      )}
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium tracking-widest uppercase">
          {eyebrow}
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-medium text-balance">
          {title}
        </h1>
      </div>
      <p className="text-lg/8 md:text-xl/9 max-w-[60ch] text-pretty">{lead}</p>
      {children}
    </div>
  );
}

/** Takes focus from the table of contents, so Tab goes on from here */
export function SectionHeading({
  sectionId,
  children,
}: {
  sectionId: string;
  children: string;
}): React.JSX.Element {
  return (
    <h2
      id={sectionHeadingId(sectionId)}
      tabIndex={-1}
      className="section-heading scroll-mt-6"
    >
      {children}
    </h2>
  );
}

export function ArticleSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <section
      aria-labelledby={sectionHeadingId(id)}
      className="flex flex-col gap-5 py-10 border-b-dashed-custom last:after:hidden last:pb-0"
    >
      <SectionHeading sectionId={id}>{title}</SectionHeading>
      {children}
    </section>
  );
}

function Prose({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <div className="flex flex-col gap-4 max-w-[65ch] text-base/7 md:text-lg/8 text-pretty">
      {children}
    </div>
  );
}

export function StatList({ stats }: { stats: Stat[] }): React.JSX.Element {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <li
          key={stat.label}
          className={cn(
            'flex flex-col items-center justify-center gap-1 p-4 rounded-xl text-center',
            'figure-panel',
          )}
        >
          <span className="font-heading text-xl sm:text-2xl md:text-3xl font-medium tabular-nums whitespace-nowrap">
            <CountUp value={stat.value} />
          </span>{' '}
          <span className="text-xs sm:text-sm text-pretty">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Highlighted code from scripts/highlight-snippets.mjs. Keys are character
 * offsets: the code is static, and they stay unique and stable.
 */
export function HighlightedCode({
  lines,
}: {
  lines: CodeLine[];
}): React.JSX.Element {
  let offset = 0;
  return (
    <>
      {lines.map((line, lineNumber) => {
        const lineKey = offset;
        const tokens = line.map(([text, color]) => {
          const key = offset;
          offset += text.length;
          return (
            <span key={key} style={{ color }}>
              {text}
            </span>
          );
        });
        offset += 1;
        return (
          <React.Fragment key={lineKey}>
            {tokens}
            {lineNumber < lines.length - 1 && '\n'}
          </React.Fragment>
        );
      })}
    </>
  );
}

export function FigureCaption({
  text,
}: {
  text: Paragraph;
}): React.JSX.Element {
  return (
    <figcaption className="px-6 sm:px-16 text-sm text-center text-pretty">
      <InlineText text={text} />
    </figcaption>
  );
}

export function CodeBlock({
  caption,
  lines,
}: {
  caption: Paragraph;
  lines: CodeLine[];
}): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-2">
      {/* Scrollable region: focusable so keyboard users can scroll it */}
      <pre
        tabIndex={0}
        className={cn(
          'overflow-x-auto p-5 rounded-xl text-sm/6',
          'bg-code-bg text-code-text',
          'focus-ring',
        )}
      >
        <code>
          <HighlightedCode lines={lines} />
        </code>
      </pre>
      <FigureCaption text={caption} />
    </figure>
  );
}

/** A picture on its own, edge to edge: no frame, only rounded corners */
export function PictureFigure({
  figure: { image, caption },
  isCover = false,
}: {
  figure: Figure;
  isCover?: boolean;
}): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-3">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={isCover ? 'eager' : 'lazy'}
        className="block w-full h-auto rounded-2xl"
      />
      <FigureCaption text={caption} />
    </figure>
  );
}

export function ImageFigure({
  images,
  caption,
}: {
  images: FigureImage[];
  caption: Paragraph;
}): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className={cn(
          'flex flex-col items-start gap-2 p-3 rounded-xl overflow-hidden bg-white',
          'border border-text-primary/15 dark:border-white/15',
        )}
      >
        {images.map((image) => (
          <img
            key={image.alt}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="block max-w-full h-auto"
          />
        ))}
      </div>
      <FigureCaption text={caption} />
    </figure>
  );
}

const INLINE_MARKUP = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/;
const INLINE_LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

function InlineLink({
  href,
  children,
}: {
  href: string;
  children: string;
}): React.JSX.Element {
  const isExternal = href.startsWith('https://');
  return (
    <a
      href={href}
      // Cloned, so the focus ring closes around each line of a wrapped link
      className="font-medium rounded-sm box-decoration-clone link-underline focus-ring"
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Text with `backticked` code and [links](href), keyed by offset */
export function InlineText({ text }: { text: Paragraph }): React.JSX.Element {
  let offset = 0;
  return (
    <>
      {text.split(INLINE_MARKUP).map((part) => {
        const key = offset;
        // An empty part still needs a key of its own
        offset += part.length + 1;
        const link = INLINE_LINK.exec(part);
        if (link) {
          return (
            <InlineLink key={key} href={link[2]}>
              {link[1]}
            </InlineLink>
          );
        }
        return part.length > 2 && part.startsWith('`') ? (
          <Code key={key}>{part.slice(1, -1)}</Code>
        ) : (
          <React.Fragment key={key}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

/** Each paragraph in a <p>, inside the article's text column */
export function Paragraphs({
  paragraphs,
}: {
  paragraphs: Paragraph[];
}): React.JSX.Element {
  return (
    <Prose>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <InlineText text={paragraph} />
        </p>
      ))}
    </Prose>
  );
}

function Code({ children }: { children: string }): React.JSX.Element {
  return (
    <code className="px-1.5 py-0.5 rounded-md text-[0.9em] break-words bg-warm-100 dark:bg-indigo-50/60">
      {children}
    </code>
  );
}
