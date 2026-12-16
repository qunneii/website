import { useEffect, type RefObject } from "react";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { gsap } from "@/animations/gsap.ts";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import { useLiteratureRuntime } from "./literatureContext.ts";

gsap.registerPlugin(Draggable, InertiaPlugin);

/**
 * Makes an element draggable with a little weight: it lifts slightly when picked
 * up, keeps sliding briefly when thrown, and stays inside the `bounds` element.
 * While dragging, text scattering is paused.
 */
export function useDraggable(
  target: RefObject<HTMLElement | null>,
  bounds: RefObject<HTMLElement | null>,
  enabled = true,
): void {
  const runtime = useLiteratureRuntime();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = target.current;
    if (!el || !enabled) return;

    const [draggable] = Draggable.create(el, {
      type: "x,y",
      bounds: bounds.current ?? undefined,
      inertia: !reducedMotion,
      throwResistance: 2600,
      edgeResistance: 0.85,
      zIndexBoost: true,
      minimumMovement: 4,
      cursor: "grab",
      activeCursor: "grabbing",
      onPress() {
        runtime.setDragging(true);
        if (!reducedMotion) gsap.to(el, { scale: 1.03, duration: 0.35, ease: "power2.out", overwrite: "auto" });
      },
      onRelease() {
        if (!reducedMotion) gsap.to(el, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        // Let the release settle before hovering can scatter text again.
        window.setTimeout(() => {
          runtime.setDragging(false);
        }, 120);
      },
    });

    return () => {
      draggable.kill();
      runtime.setDragging(false);
    };
  }, [target, bounds, enabled, reducedMotion, runtime]);
}
