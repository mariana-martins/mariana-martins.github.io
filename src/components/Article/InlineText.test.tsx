import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { InlineText } from './Article';

describe('InlineText', () => {
  it('renders backticked spans as code and keeps the rest as text', () => {
    const { container } = render(
      <p>
        <InlineText text="Keep `var()` and `var()` references" />
      </p>,
    );

    const codes = container.querySelectorAll('code');
    expect(codes).toHaveLength(2);
    expect(codes[0]).toHaveTextContent('var()');
    expect(container).toHaveTextContent('Keep var() and var() references');
  });

  it('renders links, and says which ones open a new tab', () => {
    render(
      <p>
        <InlineText text="See [the case study](/projects/case/) or [the app](https://example.com/), not FLUX.2 [klein]." />
      </p>,
    );

    const internal = screen.getByRole('link', { name: 'the case study' });
    expect(internal).toHaveAttribute('href', '/projects/case/');
    expect(internal).not.toHaveAttribute('target');
    const external = screen.getByRole('link', {
      name: 'the app (opens in a new tab)',
    });
    expect(external).toHaveAttribute('href', 'https://example.com/');
    expect(external).toHaveAttribute('target', '_blank');
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.getByText(/\[klein\]/)).toBeInTheDocument();
  });

  it('leaves text without backticks unchanged', () => {
    const { container } = render(<InlineText text="Plain text" />);

    expect(container.querySelector('code')).toBeNull();
    expect(container).toHaveTextContent('Plain text');
  });
});
