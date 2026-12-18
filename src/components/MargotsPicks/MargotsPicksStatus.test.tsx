import type React from 'react';
import { useState } from 'react';

import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import type { PickStatusFilter } from '@/lib/picks';

import { MargotsPicksStatus } from './MargotsPicksStatus';

function Harness({
  initial = 'all',
}: {
  initial?: PickStatusFilter;
}): React.JSX.Element {
  const [status, setStatus] = useState<PickStatusFilter>(initial);
  return <MargotsPicksStatus status={status} onStatusChange={setStatus} />;
}

describe('MargotsPicksStatus', () => {
  it('renders a labelled select with the current status', () => {
    render(<Harness initial="planned" />);
    const select = screen.getByRole('combobox', { name: 'Filter by status' });
    expect(select).toHaveValue('planned');
    expect(
      screen.getByRole('option', { name: 'Any status' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('option', { name: 'In Progress' }),
    ).toBeInTheDocument();
  });

  it('changes the status on selection', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filter by status' }),
      'completed',
    );
    expect(
      screen.getByRole('combobox', { name: 'Filter by status' }),
    ).toHaveValue('completed');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
