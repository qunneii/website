import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import { LetterPhysics } from "../systems/letterPhysics.ts";
import { useLiteratureRuntime } from "../systems/literatureContext.ts";
import styles from "./physics-letter-system.module.css";

/**
 * The screen-sized layer where scattered letters fall and pile up.
 * The physics world lives exactly as long as this component, so leaving
 * the page removes every fallen letter.
 */
export function PhysicsLetterSystem() {
  const layer = useRef<HTMLDivElement>(null);
  const runtime = useLiteratureRuntime();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const physics = new LetterPhysics(el, reducedMotion);
    runtime.attachPhysics(physics);
    return () => {
      physics.destroy();
      runtime.attachPhysics(null);
    };
  }, [runtime, reducedMotion]);

  return <div ref={layer} className={styles.layer} aria-hidden="true" />;
}
