import { TEXTURES } from "../data/assets.ts";
import styles from "./parallax-layers.module.css";

/**
 * Background layers behind the content: the two paper scans as faint
 * textures and a few large, pale typographic marks. Each drifts at its
 * own depth while scrolling (see systems/parallax.ts).
 */
export function ParallaxLayers() {
  return (
    <div className={styles.layers} aria-hidden="true">
      <img className={`${styles.texture} ${styles.textureTop}`} src={TEXTURES.paperLight} alt="" data-depth="0.12" />
      <img
        className={`${styles.texture} ${styles.textureLow}`}
        src={TEXTURES.paperStained}
        alt=""
        loading="lazy"
        data-depth="0.1"
      />
      <span className={`${styles.mark} ${styles.markOne}`} data-depth="0.22">
        VII
      </span>
      <span className={`${styles.mark} ${styles.markTwo}`} data-depth="-0.08">
        §
      </span>
      <span className={`${styles.mark} ${styles.markThree}`} data-depth="0.16">
        143
      </span>
    </div>
  );
}
