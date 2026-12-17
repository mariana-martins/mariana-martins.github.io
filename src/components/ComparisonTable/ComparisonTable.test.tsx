import { describe, expect, it } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { ComparisonTable } from './ComparisonTable';

const comparison = {
  caption: 'Cloud and local',
  columns: ['What matters', 'Cloud', 'Local'],
  rows: [
    ['Cost', 'Tokens', 'Hardware'],
    ['Runs', 'In a `cloud`', 'Here'],
  ],
};

describe('ComparisonTable', () => {
  it('is a named table with column and row headers', () => {
    render(<ComparisonTable comparison={comparison} />);

    const table = screen.getByRole('table', { name: 'Cloud and local' });
    expect(within(table).getAllByRole('columnheader')).toHaveLength(3);
    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((header) => header.textContent),
    ).toEqual(['Cost', 'Runs']);
  });

  it('labels each cell with its column, for the stacked layout', () => {
    render(<ComparisonTable comparison={comparison} />);

    const [cloud, local] = within(
      screen.getByRole('row', { name: /^Cost/ }),
    ).getAllByRole('cell');
    expect(cloud).toHaveTextContent(/^Cloud\s*Tokens$/);
    expect(local).toHaveTextContent(/^Local\s*Hardware$/);
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<ComparisonTable comparison={comparison} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
