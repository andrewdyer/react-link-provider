/**
 * Supplies a router's link component, or any custom link, through React
 * context, so shared components render links without depending on a router.
 *
 * @remarks
 * Register the component once with {@link LinkProvider}, and render links with
 * the component {@link useLink} returns. Without a provider, `useLink` returns
 * a native anchor that renders `to` as its `href`.
 *
 * @packageDocumentation
 */

export * from './contexts';
export * from './providers';
export * from './hooks';
export * from './types';
