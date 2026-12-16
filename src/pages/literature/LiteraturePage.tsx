import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle.ts";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import { DraggableFragments } from "./components/DraggableFragments.tsx";
import { FogBackground, FogVeil } from "./components/FogBackground.tsx";
import { GhostWords } from "./components/GhostWords.tsx";
import { HiddenReferences } from "./components/HiddenReferences.tsx";
import { LiteraryCoordinates } from "./components/LiteraryCoordinates.tsx";
import { LiteratureGallery } from "./components/LiteratureGallery.tsx";
import { ParallaxLayers } from "./components/ParallaxLayers.tsx";
import { PhysicsLetterSystem } from "./components/PhysicsLetterSystem.tsx";
import { Placed } from "./components/Placed.tsx";
import { ScatteredText } from "./components/ScatteredText.tsx";
import { SCATTER_TEXTS } from "./data/texts.ts";
import { STAGE_HEIGHT } from "./layout/place.ts";
import { LiteratureContext, LiteratureRuntime } from "./systems/literatureContext.ts";
import { startParallax } from "./systems/parallax.ts";
import styles from "./literature.module.css";

/** Page 1 — a drifting literary archive: fog, falling letters, hidden references. */
export function LiteraturePage() {
  useDocumentTitle("literature");
  const stage = useRef<HTMLDivElement>(null);
  const [runtime] = useState(() => new LiteratureRuntime());
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!stage.current || reducedMotion) return;
    return startParallax(stage.current);
  }, [reducedMotion]);

  // Text may only scatter after a real pointer movement or touch on this page.
  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      start ??= { x: event.clientX, y: event.clientY };
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 4) done();
    };
    const onDown = () => done();
    const done = () => {
      runtime.arm();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown, true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, true);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown, true);
    };
  }, [runtime]);

  return (
    <LiteratureContext.Provider value={runtime}>
      <article className={styles.page}>
        <PhysicsLetterSystem />

        <div
          ref={stage}
          className={styles.stage}
          style={{ "--stage-d": `${STAGE_HEIGHT.d}vw`, "--stage-m": `${STAGE_HEIGHT.m}vw` } as CSSProperties}
        >
          <ParallaxLayers />
          <FogBackground />

          <nav className={styles.nav} aria-label="literature">
            <Link to="/menu" viewTransition className={styles.back}>
              ← kyunney
            </Link>
          </nav>

          <LiteratureGallery bounds={stage} />

          {SCATTER_TEXTS.map((item) => (
            <Placed key={item.id} place={item.place}>
              <ScatteredText text={item.text} variant={item.variant} />
            </Placed>
          ))}

          <GhostWords />
          <LiteraryCoordinates />
          <HiddenReferences />
          <DraggableFragments bounds={stage} />
          <FogVeil />

          <Link to="/menu" viewTransition className={`${styles.back} ${styles.backEnd}`}>
            ← back to kyunney
          </Link>
        </div>
      </article>
    </LiteratureContext.Provider>
  );
}
