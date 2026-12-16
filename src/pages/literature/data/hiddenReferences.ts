import type { Place } from "../layout/place.ts";

/**
 * Places where a reference from data/references.ts can be uncovered.
 *
 * trigger: "hover"  — a nearly invisible phrase; hovering (or focusing) reveals it
 *          "click"  — a faint mark that reveals it when clicked or tapped
 *          "scroll" — reveals itself once scrolled into the middle of the screen
 * phrase:  the faint text shown before it is revealed (not used for "scroll")
 */
export type HiddenReference = {
  referenceId: string;
  trigger: "hover" | "click" | "scroll";
  phrase?: string;
  place: Place;
};

export const HIDDEN_REFERENCES: HiddenReference[] = [
  { referenceId: "onegin", trigger: "hover", phrase: "who wrote it?", place: { d: { x: 36, y: 70 }, m: { x: 6, y: 226 } } },
  { referenceId: "ainalayin", trigger: "hover", phrase: "listen", place: { d: { x: 50, y: 103 }, m: { x: 52, y: 340 } } },
  { referenceId: "crime-and-punishment", trigger: "scroll", place: { d: { x: 8, y: 190 }, m: { x: 6, y: 620 } } },
  { referenceId: "dorian-gray", trigger: "hover", phrase: "look closer", place: { d: { x: 46, y: 216 }, m: { x: 6, y: 688 } } },
  { referenceId: "three-cups-of-tea", trigger: "click", phrase: "· · ·", place: { d: { x: 8, y: 231 }, m: { x: 6, y: 720 } } },
  { referenceId: "ya-nenavizhu-svet", trigger: "hover", phrase: "?", place: { d: { x: 52, y: 246 }, m: { x: 28, y: 754 } } },
  { referenceId: "chekhov", trigger: "scroll", place: { d: { x: 14, y: 263 }, m: { x: 6, y: 798 } } },
];
