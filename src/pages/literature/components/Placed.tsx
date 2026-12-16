import type { ReactNode } from "react";
import { placeStyle, type Place } from "../layout/place.ts";
import styles from "./placed.module.css";

type PlacedProps = {
  place: Place;
  /** Parallax strength, see systems/parallax.ts. */
  depth?: number;
  className?: string;
  children: ReactNode;
};

/** Puts its children at a spot on the stage (desktop and mobile positions from data). */
export function Placed({ place, depth, className, children }: PlacedProps) {
  return (
    <div
      className={className ? `${styles.placed} ${className}` : styles.placed}
      style={placeStyle(place)}
      data-depth={depth || undefined}
    >
      {children}
    </div>
  );
}
