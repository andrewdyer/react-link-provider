import type * as React from 'react';

/**
 * Describes the props accepted by AnchorLink.
 *
 * @remarks
 * Every native anchor prop is accepted, including `ref`, except `href`, which
 * comes from {@link AnchorLinkProps.to}.
 */
export type AnchorLinkProps = Omit<React.ComponentPropsWithRef<'a'>, 'href'> & {
  /** The destination, rendered as the anchor's `href`. */
  to: string;
  /** The link's content. When omitted, the anchor renders empty. */
  children?: React.ReactNode;
};

/**
 * Renders a native anchor to `to`, the link {@link useLink} returns when no
 * {@link LinkProvider} is present.
 *
 * @remarks
 * Its other props, such as `className`, `aria-current` or `ref`, are passed
 * through to the anchor. The component is defined once, at module level, so every call
 * to {@link useLink} returns the same component and React keeps the rendered
 * anchor mounted across re-renders.
 */
const AnchorLink = ({ to, children, ...props }: AnchorLinkProps) => (
  <a {...props} href={to}>
    {children}
  </a>
);

export default AnchorLink;
