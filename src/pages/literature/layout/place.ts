import type { CSSProperties } from "react";

/**
 * Where something sits on the Literature page.
 *
 * The page is one tall "stage". Positions and widths are in vw (percent of the
 * screen width), so the whole composition scales together like a canvas:
 * x 10, y 40 means 10vw from the left and 40vw from the top of the stage.
 *
 * `d` is the layout for tablet and desktop, `m` for phones (≤ 640px).
 * Leave `w` out to let the element take its natural width.
 */
export type Spot = { x: number; y: number; w?: number };
export type Place = { d: Spot; m: Spot };

export function placeStyle(place: Place): CSSProperties {
  const { d, m } = place;
  return {
    "--dx": `${d.x}vw`,
    "--dy": `${d.y}vw`,
    "--dw": d.w === undefined ? "auto" : `${d.w}vw`,
    "--mx": `${m.x}vw`,
    "--my": `${m.y}vw`,
    "--mw": m.w === undefined ? "auto" : `${m.w}vw`,
  } as CSSProperties;
}

/** Stage heights, in vw. Keep in step with the lowest element in the data files. */
export const STAGE_HEIGHT = { d: 300, m: 890 };
