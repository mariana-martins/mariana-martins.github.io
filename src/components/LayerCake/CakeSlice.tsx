import type React from 'react';

// Attributes, not classes: one-off fills would each cost a rule in the CSS
const CREAM = 'var(--color-warm-50)';
const CREAM_SHADE = 'var(--color-warm-400)';
const VANILLA = 'var(--color-warm-500)';
const CHOCOLATE =
  'color-mix(in oklab, color-mix(in oklab, var(--color-warm-600) 75%, var(--color-highlight-red)) 60%, black)';
const BERRY = 'var(--color-highlight-red)';

/** From the top down, in the slanted space of the cut side */
const SPONGES = [
  { id: 'strawberry', y: 18, fill: 'var(--color-pink)', crumb: BERRY },
  { id: 'vanilla', y: 64, fill: VANILLA, crumb: 'var(--color-warm-600)' },
  { id: 'chocolate', y: 110, fill: CHOCOLATE, crumb: VANILLA },
];
const SPONGE_HEIGHT = 40;

/** Holes in the sponge, the same in each layer but shifted along */
const CRUMB =
  'M22 12h3M48 28h2M70 9h1M96 22h3M122 31h2M140 11h3M168 24h1M190 13h2M214 29h3M238 10h1M258 23h2';

const PLATE_CRUMBS = 'M70 300h.1M96 306h.1M262 303h.1M284 297h.1M301 291h.1';

/** A slice in three layers, each joined to its line in the list beside it */
export function CakeSlice(): React.JSX.Element {
  return (
    <svg
      role="img"
      aria-label="Drawing of a slice of cake on a plate, in three layers with cream between them: strawberry at the top, vanilla in the middle and chocolate at the bottom."
      viewBox="0 0 400 330"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block w-full h-auto"
    >
      <ellipse cx={190} cy={279} rx={184} ry={42} fill={VANILLA} />
      <ellipse cx={190} cy={272} rx={184} ry={42} fill="white" />
      <path
        d="M36 292L330 268L338 278L60 300Z"
        fill={CREAM_SHADE}
        stroke={CREAM_SHADE}
        strokeWidth={8}
      />
      {/* The top, from the tip of the slice to the round outer edge */}
      <path
        d="M30 138L196 76Q306 62 330 114Z"
        fill={CREAM}
        stroke={CREAM}
        strokeWidth={10}
      />
      <path
        d="M66 128L198 84Q280 74 308 106"
        stroke={CREAM_SHADE}
        strokeWidth={3}
      />
      <g transform="translate(30 138) skewY(-4.6)">
        <path d="M0 0H300V156H6Q0 156 0 150Z" fill={CREAM} />
        {SPONGES.map(({ id, y, fill, crumb }, index) => (
          <g key={id}>
            <rect y={y} width={286} height={SPONGE_HEIGHT} rx={5} fill={fill} />
            <path
              transform={`translate(${index * 6} ${y})`}
              d={CRUMB}
              stroke={crumb}
              strokeWidth={3}
              opacity={0.55}
            />
          </g>
        ))}
        {/* Icing running over the edge */}
        <path
          d="M0 0H300V14Q292 32 280 16Q262 12 250 20Q240 36 228 18Q204 10 186 18Q176 28 164 16Q136 12 116 20Q106 38 92 18Q66 10 48 18Q38 28 26 16Q10 14 0 18Z"
          fill={CREAM}
        />
      </g>
      <ellipse cx={226} cy={101} rx={30} ry={8} fill={CREAM_SHADE} />
      <path
        d="M196 64C194 46 212 42 226 46C240 42 258 46 256 64C254 84 238 102 226 102C214 102 198 84 196 64Z"
        fill={BERRY}
      />
      <path
        d="M210 62v2M226 66v2M242 62v2M217 77v2M235 77v2M226 89v2"
        stroke={CREAM}
        strokeWidth={3}
      />
      <path
        d="M226 48C216 56 206 54 202 46C210 42 218 42 226 46C234 42 242 42 250 46C246 54 236 56 226 48ZM226 46Q226 36 234 32"
        fill="var(--color-green-400)"
        stroke="var(--color-green-400)"
        strokeWidth={3}
      />
      <path d={PLATE_CRUMBS} stroke={CHOCOLATE} strokeWidth={4} />
      {/* On phones the list sits below, so there is nothing to point at */}
      <path
        d="M342 150L362 55H394M342 196L362 165H394M342 242L362 264H394"
        stroke="var(--color-text-primary)"
        strokeWidth={3}
        strokeDasharray="0.1 8"
        className="hidden sm:block"
      />
    </svg>
  );
}
