import { useRef, type RefObject } from "react";
import { FRAGMENTS, type DraggableFragment } from "../data/fragments.ts";
import { useDraggable } from "../systems/useDraggable.ts";
import { Placed } from "./Placed.tsx";
import styles from "./draggable-fragments.module.css";

type Props = { bounds: RefObject<HTMLElement | null> };

/** A few words that can be picked up and moved around the page. */
export function DraggableFragments({ bounds }: Props) {
  return (
    <>
      {FRAGMENTS.map((fragment) => (
        <Placed key={fragment.id} place={fragment.place} className={styles.slot}>
          <FragmentPiece fragment={fragment} bounds={bounds} />
        </Placed>
      ))}
    </>
  );
}

function FragmentPiece({ fragment, bounds }: { fragment: DraggableFragment } & Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useDraggable(ref, bounds);

  return (
    <span ref={ref} className={styles.fragment}>
      {fragment.text}
    </span>
  );
}
