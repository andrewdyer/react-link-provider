import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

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
    render(
      <AnchorLink to="/about" className="link" aria-current="page">
        About
      </AnchorLink>
    );

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('link');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('should attach a ref to the anchor', () => {
    const ref = createRef<HTMLAnchorElement>();

    render(
      <AnchorLink to="/about" ref={ref}>
        About
      </AnchorLink>
    );

    expect(ref.current).toBe(screen.getByRole('link', { name: 'About' }));
  });
});
