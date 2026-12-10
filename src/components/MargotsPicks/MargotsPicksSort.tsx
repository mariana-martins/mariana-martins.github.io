import type React from 'react';

import { Select } from '@components/Select/Select';

import { PICK_SORT_LABELS, type PickSort } from '@/lib/picks';

const SORT_ORDER: PickSort[] = ['recent', 'rating', 'alpha'];

export interface MargotsPicksSortProps {
  sort: PickSort;
  onSortChange: (sort: PickSort) => void;
}

/** A select, not a toggle group: reordering is a secondary control */
export function MargotsPicksSort({
  sort,
  onSortChange,
}: MargotsPicksSortProps): React.JSX.Element {
  return (
    <Select
      label="Sort by"
      value={sort}
      onChange={onSortChange}
      options={SORT_ORDER.map((value) => ({
        value,
        label: PICK_SORT_LABELS[value],
      }))}
    />
  );
}
