import type { LenisOptions } from "lenis";

/**
 * Window-level smooth scroll.
 * `autoRaf` stays off so GSAP's ticker is the only animation loop.
 * `respectReducedMotion` makes wheel scrolling 1:1 when the user asks for less motion.
 */
export const rootLenisOptions = {
  autoRaf: false,
  anchors: true,
  respectReducedMotion: true,
  lerp: 0.1,
} satisfies LenisOptions;
