import { useEffect, useRef, type RefObject } from "react";
import { attachPillMischief } from "../animations/pillMischief.ts";
import styles from "./nav-pills.module.css";

const PILLS = [
  { label: "about me", tone: "lime" },
  { label: "my projects", tone: "mint" },
  { label: "more", tone: "cyan" },
] as const;

interface NavPillsProps {
  /** The pills are kept from moving into this element. */
  avoidRef: RefObject<HTMLElement | null>;
}

/** Visual mockup only: the pills have no destinations, they just misbehave. */
export function NavPills({ avoidRef }: NavPillsProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const pills = Array.from(list.querySelectorAll<HTMLElement>("button"));
    return attachPillMischief(pills, {
      get obstacle() {
        return avoidRef.current;
      },
    });
  }, [avoidRef]);

  return (
    <nav className={styles.nav} aria-label="Sections (coming soon)">
      <ul ref={listRef} className={styles.list}>
        {PILLS.map((pill) => (
          <li key={pill.label}>
            <button type="button" className={`${styles.pill} ${styles[pill.tone]}`} aria-disabled="true">
              {pill.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
