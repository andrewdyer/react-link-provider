import { useMemo } from 'react';
import type * as React from 'react';

import { LinkContext } from '../../contexts';
import type { LinkComponent } from '../../types';

/**
 * Describes the props accepted by LinkProvider.
 */
export type LinkProviderProps = {
  /**
   * The component that renders every link {@link useLink} returns in this
   * subtree, given the destination as `to`, such as a router's `Link`.
   *
   * @remarks
   * Define it outside render, or memoise it. A new component on each render
   * changes the shared value, and React remounts every link that renders it.
   */
  LinkComponent: LinkComponent;
  /** The content whose links render with {@link LinkProviderProps.LinkComponent}. */
  children: React.ReactNode;
};

/**
 * Supplies the Link context to its children.
 *
 * @remarks
 * A nested provider replaces its parent's link component for its own subtree.
 */
const LinkProvider = ({ LinkComponent, children }: LinkProviderProps) => {
  const value = useMemo(() => ({ LinkComponent }), [LinkComponent]);

  return <LinkContext.Provider value={value}>{children}</LinkContext.Provider>;
};

export default LinkProvider;
