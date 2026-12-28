import 'react';

declare module 'react' {
  // inline styles here set CSS custom properties, e.g. style={{ '--d': '4' }}
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
