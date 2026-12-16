import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap.ts";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import styles from "./spotlight.module.css";

const EASE = 0.12; // how quickly the light catches up with the cursor

/**
 * A soft light that trails the cursor across the background.
 * It sits behind the content and never receives pointer events.
 * Only on devices with a fine pointer, and not under reduced motion.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let active = false;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        active = true;
        x = targetX;
        y = targetY;
        el.dataset.active = "true";
      }
    };

    const onLeave = () => {
      active = false;
      delete el.dataset.active;
    };

    const tick = () => {
      if (!active) return;
      const dx = targetX - x;
      const dy = targetY - y;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return;
      x += dx * EASE;
      y += dy * EASE;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, [reducedMotion]);

  return <div ref={ref} className={styles.spotlight} aria-hidden="true" />;
}
