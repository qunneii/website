import type { Place } from "../layout/place.ts";

/**
 * Small text fragments visitors can pick up and move (they never scatter).
 * Original placeholder words. Draggable images are set in galleryLayout.ts.
 */
export type DraggableFragment = {
  id: string;
  text: string;
  place: Place;
};

export const FRAGMENTS: DraggableFragment[] = [
  { id: "unfinished", text: "unfinished", place: { d: { x: 12, y: 90 }, m: { x: 4, y: 302 } } },
  { id: "ink", text: "ink", place: { d: { x: 40, y: 248 }, m: { x: 8, y: 746 } } },
];
