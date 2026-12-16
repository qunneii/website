import { useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "@/animations/gsap.ts";
import { rootLenisOptions } from "@/animations/lenis.ts";
import styles from "./site-layout.module.css";

function ScrollSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return null;
}

export function SiteLayout() {
  return (
    <ReactLenis root options={rootLenisOptions}>
      <ScrollSync />
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <header className={styles.header}>
        <nav aria-label="Primary">
          <Link className={styles.home} to="/">
            Home
          </Link>
        </nav>
      </header>
      <main id="content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
    </ReactLenis>
  );
}
