/** Pixel widths shared with the custom properties in styles/variables.css. */
export const breakpoints = {
  mobile: 640,
  tablet: 1024,
} as const;

export type BreakpointName = keyof typeof breakpoints;

export function matchesMaxWidth(name: BreakpointName): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  return window.matchMedia(`(max-width: ${breakpoints[name]}px)`).matches;
}
