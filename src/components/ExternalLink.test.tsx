import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ExternalLink from './ExternalLink';

describe('ExternalLink', () => {
  test('opens in a new tab without giving the new page access to this one', () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('tells screen reader users it opens a new tab, without changing the visible text', () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    const link = screen.getByRole('link');
    expect(link).toHaveAccessibleName(/^Example ?\(opens in a new tab\)$/);
    expect(link.textContent).toBe('Example (opens in a new tab)');
    expect(link.querySelector('.sr-only')).toHaveTextContent('(opens in a new tab)');
  });

  test('passes other attributes through', () => {
    render(
      <ExternalLink href="https://example.com" className="bold link" aria-label="Custom name">
        Example
      </ExternalLink>,
    );
    const link = screen.getByRole('link', { name: 'Custom name' });
    expect(link).toHaveClass('bold', 'link');
  });
});
