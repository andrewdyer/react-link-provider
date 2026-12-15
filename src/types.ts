import type * as React from 'react';

/**
 * Describes a component that renders a link, given its destination as a `to`
 * prop, such as the `Link` exported by a router.
 *
 * @remarks
 * Its props are typed `any` on purpose: each router's link takes its own
 * props alongside `to`, and the library passes them through unchanged.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LinkComponent = React.ComponentType<any>;
