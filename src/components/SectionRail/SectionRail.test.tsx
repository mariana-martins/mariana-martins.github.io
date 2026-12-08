import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

import { SECTIONS } from '@/constants';

import { SectionRail } from './SectionRail';

describe('SectionRail', () => {
  const mockScrollIntoView = jest.fn();
  const mockFocus = jest.fn();

  beforeEach(() => {
    HTMLElement.prototype.scrollIntoView = mockScrollIntoView;

    Object.defineProperty(HTMLElement.prototype, 'focus', {
      value: mockFocus,
      writable: true,
      configurable: true,
    });

    Object.values(SECTIONS).forEach((section) => {
      const targetElement = document.createElement('h2');
      targetElement.id = section.id;
      targetElement.textContent = section.label;
      document.body.appendChild(targetElement);
    });

    mockScrollIntoView.mockClear();
    mockFocus.mockClear();
  });

  afterEach(() => {
    document.body.replaceChildren();
  });

  it('offers a dot for every section, labelled on hover', () => {
    render(<SectionRail />);

    for (const section of Object.values(SECTIONS)) {
      expect(
        screen.getByRole('link', { name: section.label, hidden: true }),
      ).toHaveAttribute('href', `#${section.id}`);
    }
  });

  it('stays out of the tab order and the accessibility tree', () => {
    const { container } = render(<SectionRail />);

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    for (const link of container.querySelectorAll('a')) {
      expect(link).toHaveAttribute('tabindex', '-1');
    }
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  it('moves focus and scrolls when a dot is clicked', () => {
    render(<SectionRail />);

    fireEvent.click(
      screen.getByRole('link', { name: SECTIONS.about.label, hidden: true }),
    );

    expect(mockFocus).toHaveBeenCalled();
    expect(mockScrollIntoView).toHaveBeenCalledWith(
      expect.objectContaining({ block: 'start' }),
    );
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<SectionRail />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
