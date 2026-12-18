import { describe, expect, it, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import { Select } from './Select';

type SortValue = 'recent' | 'alpha';

const OPTIONS: Array<{ value: SortValue; label: string }> = [
  { value: 'recent', label: 'Recent first' },
  { value: 'alpha', label: 'A to Z' },
];

describe('Select', () => {
  it('renders the options under its accessible name', () => {
    render(
      <Select
        label="Sort by"
        value="recent"
        options={[...OPTIONS]}
        onChange={jest.fn()}
      />,
    );
    const select = screen.getByRole('combobox', { name: 'Sort by' });
    expect(select).toHaveValue('recent');
    expect(screen.getByRole('option', { name: 'A to Z' })).toBeInTheDocument();
  });

  it('reports the chosen value', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn<(value: SortValue) => void>();
    render(
      <Select
        label="Sort by"
        value="recent"
        options={[...OPTIONS]}
        onChange={onChange}
      />,
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Sort by' }),
      'alpha',
    );
    expect(onChange).toHaveBeenCalledWith('alpha');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Select
        label="Sort by"
        value="recent"
        options={[...OPTIONS]}
        onChange={jest.fn()}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
