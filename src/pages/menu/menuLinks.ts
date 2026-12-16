/**
 * The gallery on the menu page: one entry per image, each opening its own page.
 * Change an image, caption or route here; the router and the page both read this list.
 *
 * - `path` is relative to the site root (no leading slash).
 * - `frame` is the shape the image is shown in (CSS aspect-ratio); the image fills it
 *   without distortion and is trimmed at the edges if its own shape differs.
 */
export const MENU_LINKS = [
  {
    label: "page 1",
    path: "page-1",
    image: {
      src: "/images/gallery/IMG_3018.jpg",
      width: 1093,
      height: 995,
      alt: "drawing of a smiling white cat with a fish tail",
    },
    frame: "5 / 4",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    label: "page 2",
    path: "page-2",
    image: {
      src: "/images/gallery/IMG_3019.jpg",
      width: 736,
      height: 736,
      alt: "drawing of a pink bunny surrounded by sparkles",
    },
    frame: "4 / 5",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    label: "page 3",
    path: "page-3",
    image: {
      src: "/images/gallery/IMG_3020.jpg",
      width: 600,
      height: 600,
      alt: "drawing of a green creature with small antennae",
    },
    frame: "1 / 1",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
] as const;

export type MenuLink = (typeof MENU_LINKS)[number];
