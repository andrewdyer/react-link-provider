import { createContext } from 'react';
import type * as React from 'react';

/**
 * Describes the value shared by LinkContext.
 */
export type LinkContextValue = {
  /**
   * The component that renders every link {@link useLink} returns below the
   * provider, given the destination as `to`.
   *
   * @remarks
   * Its props are typed `any` on purpose, as for {@link LinkComponent}: each
   * router's link takes its own props alongside `to`.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  LinkComponent: React.ComponentType<any>;
};

/**
 * Shares the link component registered by the nearest {@link LinkProvider}
 * with descendant components.
 *
 * @remarks
 * The value is `undefined` outside a provider. Read it through
 * {@link useLink}, which falls back to a native anchor in that case.
 */
const LinkContext: React.Context<LinkContextValue | undefined> = createContext<
  LinkContextValue | undefined
>(undefined);

export default LinkContext;
