import type React from 'react';

import { cn } from '@/lib/cn';

// Attributes, not classes: one-off fills would each cost a rule in the CSS
const INK = 'var(--color-text-primary)';
const FUR = 'var(--color-white)';
const PINK = 'var(--color-pink)';

/** Margot from the site's logo, with the reading glasses she reviews in */
export function MargotAtWork({
  className,
  tailClassName,
  tailDelayMs,
}: {
  className?: string;
  tailClassName?: string;
  tailDelayMs?: number;
}): React.JSX.Element {
  return (
    <svg
      role="img"
      aria-label="Drawing of Margot, a fluffy white dog in reading glasses, typing on a pink laptop."
      viewBox="40 30 820 614"
      fill="none"
      stroke={INK}
      strokeWidth={13}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('block w-full h-auto', className)}
    >
      <path
        fill={FUR}
        style={{
          animationDelay: `${tailDelayMs}ms`,
          transformBox: 'fill-box',
          transformOrigin: 'bottom left',
        }}
        className={tailClassName}
        d="M690 520C716 486 712 452 706 420L736 440C744 402 728 366 704 343C778 345 828 420 820 498L844 488C846 540 816 580 774 602L804 602C790 622 762 638 730 638H680"
      />
      <path
        fill={FUR}
        d="M276 638V384L258 384C255 366 260 346 270 322L243 325C246 304 262 284 286 259L262 260C262 238 280 208 304 182C302 140 310 98 326 68C336 48 356 50 368 66L410 126C428 122 446 122 464 126L506 58C518 40 544 42 556 62C574 92 586 136 588 180C612 200 634 228 638 260L612 257C634 284 654 316 652 347L627 338C638 356 640 376 637 396L608 391C664 440 700 530 686 638Z"
      />
      <path
        fill={PINK}
        stroke="none"
        d="M349 96L332 160L376 137ZM526 94L494 136L545 164Z"
      />
      <path
        fill={PINK}
        d="M374 336C374 366 384 378 398 378C412 378 422 364 420 336"
      />
      <path
        fill={FUR}
        stroke="none"
        d="M358 322H394L395 336C384 342 366 340 358 322ZM396 322H450C440 342 408 344 396 332Z"
      />
      <path d="M395 320V332M352 326C356 344 382 350 395 332C408 350 446 348 456 328" />
      <g fill={INK} stroke="none">
        <ellipse cx={366} cy={256} rx={13} ry={20} />
        <ellipse cx={490} cy={258} rx={13} ry={20} />
        <path d="M372 290C380 282 412 282 418 292C422 306 408 320 396 320C384 320 368 306 372 290Z" />
      </g>
      <g strokeWidth={9} stroke="var(--color-purple-100)">
        <circle cx={352} cy={258} r={44} />
        <circle cx={476} cy={260} r={44} />
        <path d="M396 252C406 242 422 242 432 252M520 252L600 236M308 252L276 244" />
      </g>
      <path d="M498 484C450 524 404 540 406 600M584 528C560 590 486 604 424 604M428 602C424 592 426 582 430 576M460 602C456 592 458 582 462 576" />
      <path
        fill={PINK}
        d="M404 606H504C522 606 522 636 504 638H404M76 405H336C350 405 358 412 362 426L406 620C408 632 402 638 392 638H112C102 638 94 632 91 620L58 428C55 414 62 405 76 405Z"
      />
      <path d="M186 490L154 522L190 550M240 474L212 574M264 490L300 522L270 550" />
    </svg>
  );
}
