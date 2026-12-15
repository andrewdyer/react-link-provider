import { render, screen } from '@testing-library/react';

import AnchorLink from './AnchorLink';

describe('AnchorLink', () => {
  it('should render an anchor with `to` as its href', () => {
    render(<AnchorLink to="/about">About</AnchorLink>);

    const link = screen.getByRole('link', { name: 'About' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/about');
    expect(link).not.toHaveAttribute('to');
  });

  it('should pass other props through to the anchor', () => {
    const props = { className: 'link', 'aria-current': 'page' };

    render(
      <AnchorLink to="/about" {...props}>
        About
      </AnchorLink>
    );

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('link');
    expect(link).toHaveAttribute('aria-current', 'page');
  });
});
