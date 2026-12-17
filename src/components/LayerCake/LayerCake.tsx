import type React from 'react';

import { FigureCaption, InlineText } from '@components/Article/Article';

import type { LayerCake as LayerCakeData } from '@/types';

import { CakeSlice } from './CakeSlice';

/** The token tiers as a cake, listed from the top layer down */
export function LayerCake({
  cake: { layers, caption },
}: {
  cake: LayerCakeData;
}): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-3">
      <div className="grid sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-blue-25 dark:bg-blue-50 text-text-primary">
        <CakeSlice />
        <ul className="grid grid-rows-3 gap-3 sm:gap-0">
          {layers.map(({ ingredient, tier, text }) => (
            <li key={tier} className="flex flex-col justify-center gap-1">
              <p className="font-heading text-lg font-medium">{tier}</p>
              <p className="text-sm/5 text-pretty">
                <strong className="font-semibold">{ingredient}.</strong>{' '}
                <InlineText text={text} />
              </p>
            </li>
          ))}
        </ul>
      </div>
      <FigureCaption text={caption} />
    </figure>
  );
}
