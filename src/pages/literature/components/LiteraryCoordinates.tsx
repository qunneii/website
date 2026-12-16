import { useState } from "react";
import { COORDINATES, type LiteraryCoordinate } from "../data/coordinates.ts";
import { Placed } from "./Placed.tsx";
import styles from "./literary-coordinates.module.css";

/** Small coordinate labels; each uncovers its note on hover, focus or click. */
export function LiteraryCoordinates() {
  return (
    <>
      {COORDINATES.map((coordinate) => (
        <Placed key={coordinate.id} place={coordinate.place} className={styles.slot}>
          <Coordinate coordinate={coordinate} />
        </Placed>
      ))}
    </>
  );
}

function Coordinate({ coordinate }: { coordinate: LiteraryCoordinate }) {
  const [pinned, setPinned] = useState(false);
  const noteId = `note-${coordinate.id}`;

  return (
    <span
      className={styles.coordinate}
      data-open={pinned || undefined}
      data-align={coordinate.align ?? "left"}
      data-align-m={coordinate.alignMobile ?? coordinate.align ?? "left"}
    >
      <button
        type="button"
        className={styles.label}
        aria-expanded={pinned}
        aria-controls={noteId}
        onClick={() => setPinned((open) => !open)}
      >
        {coordinate.label}
      </button>
      <span id={noteId} className={styles.note} role="note">
        {coordinate.note}
      </span>
    </span>
  );
}
