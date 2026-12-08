import { Confetti } from '@components/Confetti/Confetti';
import { describe, expect, it } from '@jest/globals';
import { render } from '@testing-library/react';

describe('Confetti', () => {
  it('renders a hidden layer of pieces', () => {
    const { container } = render(<Confetti />);

    const layer = container.firstElementChild as HTMLElement;
    expect(layer).toHaveAttribute('aria-hidden', 'true');
    expect(layer.querySelectorAll('.confetti-piece')).toHaveLength(5);
  });
});
