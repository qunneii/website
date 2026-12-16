import type { Place } from "../layout/place.ts";

/**
 * Small coordinate-like labels. Hover, focus or click one to uncover its note.
 * These numbers are visual placeholders and are NOT tied to any book.
 * When you have a real reference, set `referenceId` (see data/references.ts)
 * and change `label` and `note` to match it.
 */
export type LiteraryCoordinate = {
  id: string;
  label: string;
  note: string;
  referenceId?: string;
  place: Place;
  /** Which side the note opens towards (default "left"); `alignMobile` overrides it on phones. */
  align?: "left" | "right";
  alignMobile?: "left" | "right";
};

export const COORDINATES: LiteraryCoordinate[] = [
  {
    id: "c-north",
    label: "59°56' N / 30°18' E",
    note: "a note for later",
    place: { d: { x: 72, y: 7 }, m: { x: 48, y: 3 } },
    align: "right",
  },
  { id: "c-ch07", label: "CH. 07", note: "a note for later", place: { d: { x: 66, y: 108 }, m: { x: 72, y: 356 } }, align: "right" },
  { id: "c-p143", label: "P. 143", note: "a note for later", place: { d: { x: 40, y: 152 }, m: { x: 6, y: 506 } } },
  { id: "c-1833", label: "1833 / 11", note: "a note for later", place: { d: { x: 78, y: 166 }, m: { x: 76, y: 526 } }, align: "right" },
  {
    id: "c-east",
    label: "51°10' N / 71°26' E",
    note: "a note for later",
    place: { d: { x: 74, y: 252 }, m: { x: 6, y: 772 } },
    align: "right",
    alignMobile: "left",
  },
];
