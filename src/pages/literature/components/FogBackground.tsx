import styles from "./fog-background.module.css";

/**
 * Layered mist, thickest at the top of the page. Each layer is a soft field of
 * blurred light drifting on its own slow path and period, so the layers never
 * line up the same way twice. Purely decorative: it ignores the pointer.
 */
export function FogBackground() {
  return (
    <div className={styles.fog} aria-hidden="true" data-depth="0.18">
      <div className={`${styles.layer} ${styles.far}`} />
      <div className={`${styles.layer} ${styles.mid}`} />
      <div className={`${styles.layer} ${styles.near}`} />
      <div className={`${styles.layer} ${styles.wisp}`} />
    </div>
  );
}

/** A thin veil in front of the content near the top: depth without hiding anything. */
export function FogVeil() {
  return <div className={styles.veil} aria-hidden="true" />;
}
