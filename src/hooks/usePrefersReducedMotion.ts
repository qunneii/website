import { useEffect, useState } from "react";
import { REDUCED_MOTION_QUERY, getPrefersReducedMotion } from "@/utils/motion.ts";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(getPrefersReducedMotion);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => {
      setReduced(media.matches);
    };

    onChange();
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, []);

  return reduced;
}
