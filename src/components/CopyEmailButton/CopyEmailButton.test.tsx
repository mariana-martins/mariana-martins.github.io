import { CopyEmailButton } from '@components/CopyEmailButton/CopyEmailButton';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

import { data } from '@/data';

describe('CopyEmailButton', () => {
  const writeText = jest.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    jest.useFakeTimers();
    writeText.mockReset();
    writeText.mockResolvedValue(undefined);
    Object.defineProperty(window.navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('copies the email address and confirms in its label', async () => {
    render(<CopyEmailButton />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
    });

    expect(writeText).toHaveBeenCalledWith(data.contact.email);
    expect(
      screen.getByRole('button', { name: 'Email copied' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Email address copied to the clipboard'),
    ).toBeInTheDocument();
  });

  it('goes back to its first label after two seconds', async () => {
    render(<CopyEmailButton />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
    });
    act(() => jest.advanceTimersByTime(2000));

    expect(
      screen.getByRole('button', { name: 'Copy email' }),
    ).toBeInTheDocument();
  });

  it('copies another way when the clipboard API is missing', async () => {
    Object.defineProperty(window.navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    });
    const execCommand = jest.fn<(command: string) => boolean>(() => true);
    Object.defineProperty(document, 'execCommand', {
      value: execCommand,
      configurable: true,
    });
    render(<CopyEmailButton />);
    const button = screen.getByRole('button', { name: 'Copy email' });
    button.focus();

    await act(async () => {
      fireEvent.click(button);
    });

    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(screen.getByRole('button', { name: 'Email copied' })).toHaveFocus();
  });

  it('shows the address to copy by hand when copying fails', async () => {
    writeText.mockRejectedValue(new Error('denied'));
    Object.defineProperty(document, 'execCommand', {
      value: jest.fn(() => false),
      configurable: true,
    });
    render(<CopyEmailButton />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
    });

    expect(
      screen.getByRole('button', { name: 'Copy email' }),
    ).toBeInTheDocument();
    expect(screen.getByText(data.contact.email)).toBeVisible();
    expect(
      screen.getByText(
        `Could not copy. The email address is ${data.contact.email}`,
      ),
    ).toBeInTheDocument();
  });

  it('does not animate before the first click', () => {
    render(<CopyEmailButton />);

    expect(
      screen
        .getByRole('button', { name: 'Copy email' })
        .querySelector('.motion-safe\\:animate-swap-in'),
    ).toBeNull();
  });

  it('should have no accessibility violations', async () => {
    jest.useRealTimers();
    const { container } = render(<CopyEmailButton />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
