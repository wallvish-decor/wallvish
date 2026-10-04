import type { CSSProperties } from 'react';

/** Typed helper for passing CSS custom properties through the style prop. */
export const vars = (props: Record<`--${string}`, string | number>) => props as CSSProperties;
