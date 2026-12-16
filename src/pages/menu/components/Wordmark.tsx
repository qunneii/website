import type { CSSProperties } from "react";
import styles from "./wordmark.module.css";

const WORD = "kyunney";

/**
 * The page title and what the word means.
 * Each letter is its own span so it can drift gently on hover.
 */
export function Wordmark() {
  return (
    <>
      <h1 className={styles.word} aria-label={WORD}>
        {[...WORD].map((char, i) => (
          <span
            key={i}
            className={styles.char}
            style={{ "--i": i } as CSSProperties}
            aria-hidden="true"
          >
            {char}
          </span>
        ))}
      </h1>
      <p className={styles.meaning}>
        It is a popular Sakha female given name derived from the root word{" "}
        <span lang="sah">күн</span> (<i>kün</i>), meaning “sun” or “day.”
      </p>
    </>
  );
}
