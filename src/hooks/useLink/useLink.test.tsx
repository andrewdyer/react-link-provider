import { render, renderHook, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import useLink from './useLink';
import { LinkProvider } from '../../LinkProvider';

type DummyLinkProps = {
  children: ReactNode;
  to: string;
};

const DummyLink = ({ children, to }: DummyLinkProps) => (
  <a href={to} data-testid="dummy-link">
    {children}
  </a>
);

type TestComponentProps = {
  to: string;
  children: ReactNode;
};

const TestComponent = ({ to, children }: TestComponentProps) => {
  const Link = useLink();

  return <Link to={to}>{children}</Link>;
};

describe('useLink', () => {
  it('should return the LinkComponent from context', () => {
    render(
      <LinkProvider LinkComponent={DummyLink}>
        <TestComponent to="/home">Home</TestComponent>
      </LinkProvider>
    );

    const link = screen.getByText('Home');
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/home');
  });

  it('should default to <a> when no provider is used', () => {
    render(<TestComponent to="/default">Default</TestComponent>);

    const link = screen.getByText('Default');
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/default');
  });

  it('should return the same fallback on every call when no provider is used', () => {
    const { result, rerender } = renderHook(() => useLink());
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });

  it('should keep the fallback anchor mounted when its parent re-renders', () => {
    const { rerender } = render(
      <TestComponent to="/default">Default</TestComponent>
    );
    const link = screen.getByText('Default');
    link.focus();

    rerender(<TestComponent to="/default">Default</TestComponent>);

    expect(screen.getByText('Default')).toBe(link);
    expect(link).toHaveFocus();
  });
});
