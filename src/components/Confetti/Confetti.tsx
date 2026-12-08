import type React from 'react';

/** A one-shot burst; pieces and colours live in the confetti-piece utility */
export function Confetti(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40"
    >
      <span className="confetti-piece" />
      <span className="confetti-piece" />
      <span className="confetti-piece" />
      <span className="confetti-piece" />
      <span className="confetti-piece" />
    </div>
  );
}
