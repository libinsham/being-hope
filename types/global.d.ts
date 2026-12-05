import 'react';
import 'csstype';

// Allow CSS custom properties in inline `style={{ '--x': ... }}`.
declare module 'csstype' {
  interface Properties {
    [index: `--${string}`]: string | number | undefined;
  }
}

// Allow third‑party custom elements used by the original markup (Slider Revolution `sr7-*`).
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      [elem: `sr7-${string}`]: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>;
    }
  }
}
