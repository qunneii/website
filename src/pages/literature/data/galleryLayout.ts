import type { Place } from "../layout/place.ts";

/**
 * Where each asset from data/assets.ts sits, and how it behaves.
 * Width is in vw; height follows the asset's own aspect ratio.
 *
 * depth:     parallax strength (0 = scrolls normally, 0.1 = drifts a little slower)
 * draggable: visitors can pick it up and move it
 * reveal:    clicking the image uncovers text below it — a reference id, or a note
 */
export type GalleryPlacement = {
  assetId: string;
  place: Place;
  depth?: number;
  draggable?: boolean;
  reveal?: { referenceId?: string; text?: string };
};

export const GALLERY_LAYOUT: GalleryPlacement[] = [
  {
    assetId: "tower",
    place: { d: { x: 62, y: 14, w: 24 }, m: { x: 44, y: 38, w: 50 } },
    depth: 0.08,
    reveal: { text: "a note for later" },
  },
  {
    assetId: "manuscript-profile",
    place: { d: { x: 8, y: 52, w: 21 }, m: { x: 6, y: 130, w: 56 } },
    depth: -0.04,
  },
  {
    assetId: "madrid",
    place: { d: { x: 66, y: 64, w: 26 }, m: { x: 30, y: 246, w: 64 } },
    depth: 0.05,
  },
  {
    assetId: "beetle",
    place: { d: { x: 44, y: 116, w: 22 }, m: { x: 20, y: 384, w: 60 } },
    reveal: { referenceId: "metamorphosis" },
  },
  {
    assetId: "manuscript-horses",
    place: { d: { x: 74, y: 112, w: 19 }, m: { x: 56, y: 464, w: 38 } },
    depth: 0.1,
    draggable: true,
  },
  {
    assetId: "canal",
    place: { d: { x: 38, y: 160, w: 34 }, m: { x: 6, y: 530, w: 70 } },
    depth: -0.05,
  },
  {
    assetId: "printed-quote",
    place: { d: { x: 77, y: 172, w: 17 }, m: { x: 56, y: 622, w: 38 } },
    draggable: true,
  },
  {
    assetId: "animation-slot",
    place: { d: { x: 40, y: 262, w: 14 }, m: { x: 66, y: 776, w: 28 } },
    depth: 0.06,
  },
];
