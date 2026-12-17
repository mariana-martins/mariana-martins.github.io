import type React from 'react';

// Attributes, not classes: one-off fills would each cost a rule in the CSS
const CREAM = 'var(--color-warm-50)';
const CREAM_SHADE = 'var(--color-warm-400)';
const BISCUIT = 'var(--color-warm-500)';
const COFFEE =
  'color-mix(in oklab, var(--color-warm-600) 75%, var(--color-highlight-red))';
const COCOA = `color-mix(in oklab, ${COFFEE} 60%, black)`;
const SOAKED = 'url(#tiramisu-biscuit)';

/** Piped cream, back row first so the front row overlaps it */
const DOLLOPS = [
  ...[94, 152, 210, 268].map((x) => ({ x, y: 78 })),
  ...[38, 99, 160, 221].map((x) => ({ x, y: 114 })),
];

/** Two rows of biscuits, staggered like bricks: left edge, top and width */
const BISCUITS = [
  [44, 197, 148],
  [196, 197, 83],
  [44, 234, 76],
  [124, 234, 155],
];

/** Crumb of the biscuits, on the front and on the side */
const PORES =
  'M57 220h2M72 205h3M90 218h3M108 205h1M120 218h2M136 208h1M156 218h2M172 205h1M212 219h1M228 209h2M241 218h1M257 209h2M57 258h3M76 242h2M89 259h1M108 246h3M138 256h1M152 246h3M172 255h1M188 245h2M203 257h3M218 245h2M233 256h3M248 243h3M266 257h2M297 219h2M306 200h1M321 206h1M331 183h2M294 257h3M310 233h3M320 241h3M334 220h2';

/** Cocoa that missed the slice */
const DUST =
  'M329 297h.1M307 300h.1M283 301h.1M265 303h.1M251 308h.1M229 309h.1M208 312h.1M184 312h.1M164 307h.1M144 306h.1M115 308h.1M95 306h.1M82 301h.1M60 299h.1M46 294h.1M36 290h.1M37 285h.1';

function CoffeeBean({ transform }: { transform: string }): React.JSX.Element {
  return (
    <g transform={transform}>
      <ellipse rx={14} ry={9.5} fill={COCOA} />
      <path d="M-12 1C-6 -6 5 7 12 -1" stroke={BISCUIT} strokeWidth={2.5} />
    </g>
  );
}

/** A slice in three layers, each joined to its line in the list beside it */
export function TiramisuSlice(): React.JSX.Element {
  return (
    <svg
      role="img"
      aria-label="Drawing of a slice of tiramisu on a plate, in three layers: piped tops dusted with cocoa, cream in the middle and coffee-soaked biscuits at the bottom."
      viewBox="0 0 400 330"
      fill="none"
      strokeLinecap="round"
      className="block w-full h-auto"
    >
      <defs>
        <linearGradient id="tiramisu-biscuit" x2="0" y2="1">
          <stop stopColor={BISCUIT} />
          <stop offset="0.9" stopColor={COFFEE} />
        </linearGradient>
      </defs>
      <ellipse cx={192} cy={283} rx={184} ry={42} fill={BISCUIT} />
      <ellipse cx={192} cy={276} rx={184} ry={42} fill="white" />
      <path
        d="M44 274H284L352 226L354 232L286 282H50Z"
        fill={CREAM_SHADE}
        stroke={CREAM_SHADE}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Cream fills the block, and the biscuits are set into it */}
      <path d="M282 134L350 90V224L282 274Z" fill={CREAM_SHADE} />
      <path d="M40 134H282V274H48Q40 274 40 266Z" fill={CREAM} />
      {BISCUITS.map(([x, y, width]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height={34}
          rx={14}
          fill={SOAKED}
        />
      ))}
      {[0, 37].map((y) => (
        <path
          key={y}
          transform={`translate(0 ${y})`}
          d="M286 214Q286 203 295 197L339 168Q350 162 350 174V180Q350 190 342 196L298 226Q286 234 286 222Z"
          fill={SOAKED}
        />
      ))}
      <path d={PORES} stroke={COCOA} strokeWidth={3} opacity={0.4} />
      <path
        d="M58 166Q84 158 108 165M136 178Q170 170 202 178M226 163Q246 158 266 164"
        stroke={CREAM_SHADE}
        strokeWidth={4}
      />
      <path d="M40 136L108 90H350L282 136Z" fill={COCOA} />
      {DOLLOPS.map(({ x, y }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path
            d="M0 22C-6 4 6 -10 20 -14C26 -16 28 -24 34 -24C40 -24 40 -14 46 -10C60 -2 68 10 62 22C58 32 4 32 0 22Z"
            fill={CREAM}
          />
          <path
            d="M2 10C4 -2 12 -11 21 -14C27 -16 29 -24 34 -24C40 -24 40 -14 46 -10C54 -5 60 2 62 10C58 17 52 10 46 14C40 19 36 11 30 15C24 19 20 12 14 15C8 18 4 16 2 10Z"
            fill={COCOA}
          />
          <path
            d="M14 4h.1M22 -5h.1M27 5h.1M34 -14h.1M36 0h.1M45 -2h.1M51 6h.1"
            stroke={COFFEE}
            strokeWidth={3}
          />
        </g>
      ))}
      <path d={DUST} stroke={COCOA} strokeWidth={2.5} opacity={0.7} />
      <CoffeeBean transform="translate(318 289) rotate(-24)" />
      <CoffeeBean transform="translate(346 272) rotate(30)" />
      {/* On phones the list sits below, so there is nothing to point at */}
      <path
        d="M342 72L356 55H394M358 140L370 165H394M358 214L376 262H394"
        stroke="var(--color-text-primary)"
        strokeWidth={3}
        strokeDasharray="0.1 8"
        className="hidden sm:block"
      />
    </svg>
  );
}
