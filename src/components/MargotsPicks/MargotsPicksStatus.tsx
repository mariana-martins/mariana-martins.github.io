import type React from 'react';

import { Select } from '@components/Select/Select';

import { PICK_STATUS_LABELS, type PickStatusFilter } from '@/lib/picks';
import type { PickStatus } from '@/types';

const STATUS_ORDER: PickStatus[] = ['in-progress', 'completed', 'planned'];

export interface MargotsPicksStatusProps {
  status: PickStatusFilter;
  onStatusChange: (status: PickStatusFilter) => void;
}

export function MargotsPicksStatus({
  status,
  onStatusChange,
}: MargotsPicksStatusProps): React.JSX.Element {
  return (
    <Select
      label="Filter by status"
      value={status}
      onChange={onStatusChange}
      options={[
        { value: 'all', label: 'Any status' },
        ...STATUS_ORDER.map((value) => ({
          value,
          label: PICK_STATUS_LABELS[value],
        })),
      ]}
    />
  );
}
