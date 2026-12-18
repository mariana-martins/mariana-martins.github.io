import type React from 'react';
import { useState } from 'react';

import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import type { PickSort } from '@/lib/picks';

import { MargotsPicksSort } from './MargotsPicksSort';

function Harness({
  initial = 'recent',
}: {
  initial?: PickSort;
}): React.JSX.Element {
  const [sort, setSort] = useState<PickSort>(initial);
  return <MargotsPicksSort sort={sort} onSortChange={setSort} />;
}

describe('MargotsPicksSort', () => {
  it('renders a labelled select with the current sort', () => {
    render(<Harness initial="rating" />);
    const select = screen.getByRole('combobox', { name: 'Sort by' });
    expect(select).toHaveValue('rating');
    expect(
      screen.getByRole('option', { name: 'Recent first' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'A to Z' })).toBeInTheDocument();
  });

  it('changes the sort on selection', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Sort by' }),
      'alpha',
    );
    expect(screen.getByRole('combobox', { name: 'Sort by' })).toHaveValue(
      'alpha',
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
