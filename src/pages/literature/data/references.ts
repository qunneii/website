/**
 * The literary references behind the page.
 *
 * Everything here is a placeholder until you fill it in. Rules for the content:
 * - `quote` is only for a real, checked quotation (with `locator` if you know the page).
 * - `note` is for your own words.
 * - Leave a field out rather than guessing.
 *
 * Other parts of the page point at a reference by its `id`
 * (hidden references, gallery reveals). Add a reference by adding an object here.
 */
export type LiteraryReference = {
  id: string;
  /** Work title as you want it shown. */
  work?: string;
  author?: string;
  /** A real quotation, copied from the book. */
  quote?: string;
  /** Your own note. */
  note?: string;
  /** Page / chapter, e.g. "P. 143" or "CH. 07". */
  locator?: string;
  /** Free-form coordinates or a date, e.g. "1833 / 11". */
  coordinates?: string;
  /** id of an asset in data/assets.ts. */
  imageId?: string;
  /** Path to a GIF or video in public/literature/animations. */
  animation?: string;
  /** Extra words that may drift around the page for this reference. */
  ghostWords?: string[];
  /** Links to other pages on the site. */
  links?: { label: string; to: string }[];
};

export const PLACEHOLDER_NOTE = "a note for later";

export const REFERENCES: LiteraryReference[] = [
  { id: "chekhov", author: "Anton Chekhov", note: PLACEHOLDER_NOTE },
  { id: "ainalayin", work: "Айналайын", author: "Olzhas Suleimenov", note: PLACEHOLDER_NOTE },
  {
    id: "crime-and-punishment",
    work: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    note: PLACEHOLDER_NOTE,
  },
  {
    id: "metamorphosis",
    work: "The Metamorphosis",
    author: "Franz Kafka",
    note: PLACEHOLDER_NOTE,
    imageId: "beetle",
  },
  {
    id: "dorian-gray",
    work: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    note: PLACEHOLDER_NOTE,
  },
  { id: "onegin", work: "Eugene Onegin", author: "Alexander Pushkin", note: PLACEHOLDER_NOTE },
  { id: "three-cups-of-tea", work: "Three Cups of Tea", note: PLACEHOLDER_NOTE },
  { id: "ya-nenavizhu-svet", work: "Я ненавижу свет", note: PLACEHOLDER_NOTE },
];

export function findReference(id: string | undefined): LiteraryReference | undefined {
  return id ? REFERENCES.find((ref) => ref.id === id) : undefined;
}
