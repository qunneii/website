import { PLACEHOLDER_NOTE, type LiteraryReference } from "../data/references.ts";
import styles from "./reference-reveal.module.css";

/** How an uncovered reference looks: author, work, then the quotation or note. */
export function ReferenceReveal({ reference }: { reference: LiteraryReference }) {
  const body = reference.quote ? `“${reference.quote}”` : reference.note;
  const isPlaceholder = !reference.quote && reference.note === PLACEHOLDER_NOTE;

  return (
    <span className={styles.reveal}>
      {reference.author && <span className={styles.author}>{reference.author}</span>}
      {reference.work && <span className={styles.work}>{reference.work}</span>}
      {(reference.locator || reference.coordinates) && (
        <span className={styles.meta}>{[reference.locator, reference.coordinates].filter(Boolean).join("  ·  ")}</span>
      )}
      {body && <span className={isPlaceholder ? `${styles.body} ${styles.placeholder}` : styles.body}>{body}</span>}
    </span>
  );
}
