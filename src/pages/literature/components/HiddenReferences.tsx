import { useEffect, useRef, useState } from "react";
import { findReference } from "../data/references.ts";
import { HIDDEN_REFERENCES, type HiddenReference } from "../data/hiddenReferences.ts";
import { Placed } from "./Placed.tsx";
import { ReferenceReveal } from "./ReferenceReveal.tsx";
import styles from "./hidden-references.module.css";

/** Spots where a reference can be uncovered: by hovering, clicking or scrolling past. */
export function HiddenReferences() {
  return (
    <>
      {HIDDEN_REFERENCES.map((hidden) => (
        <Placed key={hidden.referenceId} place={hidden.place} className={styles.slot}>
          <Hidden hidden={hidden} />
        </Placed>
      ))}
    </>
  );
}

function Hidden({ hidden }: { hidden: HiddenReference }) {
  const reference = findReference(hidden.referenceId);
  const [revealed, setRevealed] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (hidden.trigger !== "scroll" || revealed || !anchor.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRevealed(true);
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    observer.observe(anchor.current);
    return () => observer.disconnect();
  }, [hidden.trigger, revealed]);

  if (!reference) return null;
  if (revealed) return <ReferenceReveal reference={reference} />;

  if (hidden.trigger === "scroll") return <span ref={anchor} className={styles.anchor} />;

  const reveal = () => setRevealed(true);
  const label = `uncover ${reference.work ?? reference.author ?? "a reference"}`;

  if (hidden.trigger === "click") {
    return (
      <button type="button" className={styles.phrase} onClick={reveal} aria-label={label}>
        {hidden.phrase}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={styles.phrase}
      onPointerEnter={reveal}
      onFocus={reveal}
      onClick={reveal}
      aria-label={label}
    >
      {hidden.phrase}
    </button>
  );
}
