import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { fireEvent, render, screen, within } from '@testing-library/react';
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

  it('offers a dot for every section, named after it', () => {
    render(<SectionRail />);

    const rail = within(
      screen.getByRole('navigation', { name: 'On this page' }),
    );
    for (const section of Object.values(SECTIONS)) {
      expect(rail.getByRole('link', { name: section.label })).toHaveAttribute(
        'href',
        `#${section.id}`,
      );
    }
  });

  it('moves focus and scrolls when a dot is clicked', () => {
    render(<SectionRail />);

    fireEvent.click(screen.getByRole('link', { name: SECTIONS.about.label }));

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
