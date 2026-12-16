import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { MenuLink } from "../menuLinks.ts";
import styles from "./gallery.module.css";

/** Hand-made compositions; each is defined in gallery.module.css for every screen size. */
const LAYOUTS = ["a", "b", "c"] as const;

/** Small seeded random generator (mulberry32), so the same seed gives the same order. */
function seededRandom(seed: number): () => number {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], seed: number): T[] {
  const random = seededRandom(seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/*
 * Picked once per full page load (module scope), so the arrangement never
 * changes on re-render, on mouse movement, or when returning to the page.
 */
const layout = LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)];
const orderSeed = Math.floor(Math.random() * 2 ** 32);

type GalleryProps = {
  items: readonly MenuLink[];
};

export function Gallery({ items }: GalleryProps) {
  const arranged = shuffled(items, orderSeed);

  return (
    <ul className={styles.gallery} data-layout={layout}>
      {arranged.map(({ path, image, frame, caption }) => (
        <li key={path} className={styles.item}>
          <Link to={`/${path}`} viewTransition className={styles.link}>
            <span className={styles.frame} style={{ aspectRatio: frame } as CSSProperties}>
              <img
                className={styles.image}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
              />
            </span>
            <span className={styles.caption}>{caption}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
