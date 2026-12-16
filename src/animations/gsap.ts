import gsap from "gsap";

let configured = false;

/** Shared GSAP defaults. Pages import `gsap` from here instead of the package. */
export function configureGsap(): void {
  if (configured) return;
  configured = true;

  gsap.defaults({
    duration: 0.8,
    ease: "power2.out",
  });

  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: reduce)", () => {
    gsap.defaults({
      duration: 0,
      ease: "none",
    });

    return () => {
      gsap.defaults({
        duration: 0.8,
        ease: "power2.out",
      });
    };
  });
}

export { gsap };
