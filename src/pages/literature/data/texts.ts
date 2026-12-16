import type { Place } from "../layout/place.ts";

/**
 * Text blocks that break apart when hovered (tapped on touch screens).
 * The work titles come from the reference list; the short lines are original
 * placeholder notes, not quotations. Replace or add freely.
 *
 * variant: "title" (page title), "work" (large titles), "note" (small lines)
 */
export type ScatterTextItem = {
  id: string;
  text: string;
  variant: "title" | "work" | "note";
  place: Place;
};

export const SCATTER_TEXTS: ScatterTextItem[] = [
  { id: "title", text: "literature", variant: "title", place: { d: { x: 6, y: 8 }, m: { x: 5, y: 14 } } },
  {
    id: "note-air",
    text: "a page turned too quickly leaves its words in the air",
    variant: "note",
    place: { d: { x: 9, y: 31, w: 30 }, m: { x: 6, y: 42, w: 34 } },
  },
  { id: "onegin", text: "Eugene Onegin", variant: "work", place: { d: { x: 34, y: 62 }, m: { x: 6, y: 214 } } },
  { id: "ainalayin", text: "Айналайын", variant: "work", place: { d: { x: 30, y: 96 }, m: { x: 6, y: 336 } } },
  {
    id: "metamorphosis",
    text: "The Metamorphosis",
    variant: "work",
    place: { d: { x: 6, y: 122 }, m: { x: 6, y: 368 } },
  },
  {
    id: "note-window",
    text: "between chapter seven and the window, someone kept reading",
    variant: "note",
    place: { d: { x: 8, y: 146, w: 28 }, m: { x: 6, y: 470, w: 44 } },
  },
  {
    id: "crime",
    text: "Crime and Punishment",
    variant: "work",
    place: { d: { x: 6, y: 174, w: 28 }, m: { x: 6, y: 594, w: 60 } },
  },
  {
    id: "dorian",
    text: "The Picture of Dorian Gray",
    variant: "work",
    place: { d: { x: 46, y: 202, w: 48 }, m: { x: 6, y: 662, w: 86 } },
  },
  {
    id: "three-cups",
    text: "Three Cups of Tea",
    variant: "work",
    place: { d: { x: 8, y: 224 }, m: { x: 6, y: 708 } },
  },
  {
    id: "svet",
    text: "Я ненавижу свет",
    variant: "work",
    place: { d: { x: 52, y: 238 }, m: { x: 28, y: 742 } },
  },
  { id: "chekhov", text: "Anton Chekhov", variant: "work", place: { d: { x: 14, y: 256 }, m: { x: 6, y: 786 } } },
  {
    id: "note-fog",
    text: "the last line stays in the fog",
    variant: "note",
    place: { d: { x: 60, y: 266, w: 28 }, m: { x: 6, y: 826, w: 50 } },
  },
];
