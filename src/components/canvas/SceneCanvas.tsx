import { AdaptiveDpr } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion.ts";
import styles from "./scene-canvas.module.css";

/**
 * Opt-in WebGL mount. Pages render this when they need a scene.
 * It stays out of the layout until then, and it does not animate on its own.
 */
export function SceneCanvas() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className={styles.root} aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={reducedMotion ? 1 : [1, 1.5]}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        }}
      >
        <AdaptiveDpr />
      </Canvas>
    </div>
  );
}
