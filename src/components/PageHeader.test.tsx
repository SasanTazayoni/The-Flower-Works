import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PageHeader from './PageHeader';

describe('PageHeader', () => {
  test("renders the page's single top-level heading", () => {
    render(<PageHeader>About us</PageHeader>);
    const heading = screen.getByRole('heading', { level: 1, name: 'About us' });
    expect(heading.parentElement).toHaveClass('page__header');
    expect(screen.getAllByRole('heading')).toHaveLength(1);
  });
});
