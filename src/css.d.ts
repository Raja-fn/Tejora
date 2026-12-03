import "react";

declare module "react" {
  // Allow CSS custom properties in style={{}}.
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
