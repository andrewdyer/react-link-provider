import { useContext } from 'react';
import type * as React from 'react';

import { AnchorLink } from '../../components';
import { LinkContext } from '../../contexts';

/**
 * Returns the link component registered by the nearest {@link LinkProvider},
 * so a component can render links without depending on a router.
 *
 * @returns The provider's `LinkComponent`, or {@link AnchorLink}, a native
 * anchor that renders `to` as its `href`, when no provider is present. Render
 * it with a `to` prop; any other props are passed through to it.
 *
 * @remarks
 * The other props are typed `any` on purpose, as for {@link LinkComponent}:
 * each router's link takes its own props alongside `to`.
 *
 * @example
 * ```tsx
 * const Navigation = () => {
 *   const Link = useLink();
 *
 *   return <Link to="/about">About</Link>;
 * };
 * ```
 */
const useLink = (): React.ComponentType<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  { to: string } & Record<string, any>
> => {
  const context = useContext(LinkContext);

  if (context) return context.LinkComponent;

  return AnchorLink;
};

export default useLink;
