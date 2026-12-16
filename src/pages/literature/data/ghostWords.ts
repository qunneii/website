import type { Place } from "../layout/place.ts";

/**
 * Nearly invisible words that surface from the fog.
 * Original placeholder fragments, not quotations. Add a line to add a word.
 *
 * reveal: "near"   — appears as the cursor approaches (always faintly there)
 *         "scroll" — appears while it passes the middle of the screen
 * strength: how visible it can become, 0–1 (default 0.7)
 */
export type GhostWord = {
  text: string;
  place: Place;
  reveal: "near" | "scroll";
  strength?: number;
};

export const GHOST_WORDS: GhostWord[] = [
  { text: "fog", reveal: "near", place: { d: { x: 44, y: 20 }, m: { x: 8, y: 92 } } },
  { text: "свет", reveal: "near", strength: 0.55, place: { d: { x: 20, y: 46 }, m: { x: 22, y: 118 } } },
  { text: "a door left open", reveal: "near", place: { d: { x: 46, y: 40 }, m: { x: 8, y: 33 } } },
  { text: "unwritten", reveal: "scroll", place: { d: { x: 50, y: 84 }, m: { x: 64, y: 206 } } },
  { text: "snow on the margins", reveal: "near", place: { d: { x: 12, y: 106 }, m: { x: 6, y: 330 } } },
  { text: "who was reading?", reveal: "near", strength: 0.6, place: { d: { x: 58, y: 146 }, m: { x: 8, y: 520 } } },
  { text: "chapter missing", reveal: "scroll", place: { d: { x: 26, y: 140 }, m: { x: 50, y: 448 } } },
  { text: "туман", reveal: "near", place: { d: { x: 24, y: 196 }, m: { x: 70, y: 600 } } },
  { text: "the river remembers", reveal: "near", place: { d: { x: 48, y: 191 }, m: { x: 30, y: 588 } } },
  { text: "turn the page", reveal: "scroll", place: { d: { x: 10, y: 212 }, m: { x: 52, y: 692 } } },
  { text: "между строк", reveal: "near", strength: 0.5, place: { d: { x: 30, y: 244 }, m: { x: 50, y: 770 } } },
  { text: "an unsent letter", reveal: "near", place: { d: { x: 72, y: 230 }, m: { x: 40, y: 724 } } },
  { text: "remember", reveal: "near", place: { d: { x: 62, y: 282 }, m: { x: 8, y: 858 } } },
  { text: "silence", reveal: "scroll", strength: 0.5, place: { d: { x: 84, y: 290 }, m: { x: 66, y: 870 } } },
];
