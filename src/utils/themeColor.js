// Accent colors that adapt to the active theme (darker, higher-contrast values in light mode).
const MAP = {
  '#14b8a6': '--c-teal',
  '#f59e0b': '--c-amber',
  '#ffb347': '--c-orange',
  '#0ea5e9': '--c-sky',
};
export const tc = (hex, alpha = 1) => `rgb(var(${MAP[hex] || '--c-teal'}) / ${alpha})`;
