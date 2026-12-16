/**
 * Media for the Literature page: what each file is, not where it goes
 * (placement lives in data/galleryLayout.ts).
 *
 * To add a file: copy it into public/literature/<folder>/, add an entry here,
 * then place it in galleryLayout.ts. Kinds: "image" and "gif" render as <img>,
 * "video" as a muted looping <video>, "placeholder" as an empty neutral slot.
 */
export type LiteratureAsset = {
  id: string;
  kind: "image" | "gif" | "video" | "placeholder";
  src?: string;
  width: number;
  height: number;
  alt: string;
  /** Artist or source credit, shown nowhere yet; fill in when known. */
  credit?: string;
};

export const ASSETS: LiteratureAsset[] = [
  {
    id: "madrid",
    kind: "image",
    src: "/literature/images/IMG_3022.jpg",
    width: 1080,
    height: 1350,
    alt: "black-and-white photographs of Madrid streets with a handwritten note about the city",
  },
  {
    id: "canal",
    kind: "image",
    src: "/literature/images/IMG_3027.jpg",
    width: 1199,
    height: 948,
    alt: "line drawing of a canal between old city buildings",
  },
  {
    id: "beetle",
    kind: "image",
    src: "/literature/images/IMG_3029.jpg",
    width: 512,
    height: 512,
    alt: "ink drawing of a giant beetle lying in a bed in an attic room",
    credit: "",
  },
  {
    id: "tower",
    kind: "image",
    src: "/literature/scans/IMG_3021.jpg",
    width: 1102,
    height: 1600,
    alt: "drawing of thin trees and a power-line tower in fog and snow",
  },
  {
    id: "manuscript-profile",
    kind: "image",
    src: "/literature/scans/IMG_3024.jpg",
    width: 736,
    height: 981,
    alt: "handwritten manuscript page with crossed-out lines, a profile sketch and a building",
  },
  {
    id: "manuscript-horses",
    kind: "image",
    src: "/literature/scans/IMG_3026.jpg",
    width: 1093,
    height: 1707,
    alt: "manuscript page with crossed-out lines and small sketches of horses and riders",
  },
  {
    id: "printed-quote",
    kind: "image",
    src: "/literature/scans/IMG_3028.jpg",
    width: 736,
    height: 706,
    alt: "printed page: “The deepest form of slavery is the hunger for being understood.” Fyodor Dostoevsky",
  },
  {
    id: "animation-slot",
    kind: "placeholder",
    width: 4,
    height: 5,
    alt: "",
  },
];

/** Paper textures used as faint background layers (see components/ParallaxLayers). */
export const TEXTURES = {
  paperLight: "/literature/textures/IMG_3023.jpg",
  paperStained: "/literature/textures/IMG_3025.jpg",
};
