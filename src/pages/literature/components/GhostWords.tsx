import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/animations/gsap.ts";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import { GHOST_WORDS } from "../data/ghostWords.ts";
import { Placed } from "./Placed.tsx";
import styles from "./ghost-words.module.css";

const RADIUS = 280; // px around the cursor where words start to surface

/**
 * Almost invisible words. "near" words surface as the cursor approaches;
 * "scroll" words (and every word on touch screens) surface while they pass
 * the middle of the screen. All the content comes from data/ghostWords.ts.
 */
export function GhostWords() {
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const all = [...container.querySelectorAll<HTMLElement>("[data-ghost]")];
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Scroll-revealed words.
    const scrollWords = all.filter((el) => !finePointer || el.dataset.ghost === "scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).style.setProperty("--reveal", entry.isIntersecting ? "1" : "0");
        }
      },
      { rootMargin: "-30% 0px -30% 0px" },
    );
    scrollWords.forEach((el) => observer.observe(el));

    if (!finePointer) return () => observer.disconnect();

    // Cursor-revealed words.
    const near = all
      .filter((el) => el.dataset.ghost === "near")
      .map((el) => ({ el, value: 0 }));
    const pointer = { x: -9999, y: -9999 };
    let settled = true;

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      settled = false;
    };
    const onScroll = () => {
      settled = false;
    };

    const tick = () => {
      if (settled) return;
      let moving = false;
      const vh = window.innerHeight;
      for (const word of near) {
        const rect = word.el.getBoundingClientRect();
        let target = 0;
        if (rect.bottom > -RADIUS && rect.top < vh + RADIUS) {
          const dx = pointer.x - (rect.left + rect.width / 2);
          const dy = pointer.y - (rect.top + rect.height / 2);
          const closeness = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
          target = closeness ** 1.6;
        }
        const next = reducedMotion ? target : word.value + (target - word.value) * 0.06;
        if (Math.abs(next - word.value) > 0.002) moving = true;
        word.value = next;
        word.el.style.setProperty("--reveal", next.toFixed(3));
      }
      settled = !moving;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
    };
  }, [reducedMotion]);

  return (
    <div ref={root} aria-hidden="true">
      {GHOST_WORDS.map((word, i) => (
        <Placed key={`${word.text}-${i}`} place={word.place} className={styles.slot}>
          <span
            className={styles.word}
            data-ghost={word.reveal}
            style={{ "--strength": word.strength ?? 0.7, "--size": `${1 + (i % 4) * 0.35}` } as CSSProperties}
          >
            {word.text}
          </span>
        </Placed>
      ))}
    </div>
  );
}
