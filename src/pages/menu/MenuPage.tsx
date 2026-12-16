import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle.ts";
import { Gallery } from "./components/Gallery.tsx";
import { Spotlight } from "./components/Spotlight.tsx";
import { Wordmark } from "./components/Wordmark.tsx";
import { MENU_LINKS } from "./menuLinks.ts";
import styles from "./menu.module.css";

/** The page "aliya" opens: a small monochrome gallery whose images lead to their own pages. */
export function MenuPage() {
  useDocumentTitle("kunney");

  return (
    <article className={styles.page}>
      <Spotlight />

      <div className={styles.content}>
        <nav className={styles.nav} aria-label="site">
          <Link to="/" viewTransition className={styles.home}>
            home
          </Link>
        </nav>

        <div className={styles.masthead}>
          <Wordmark />
        </div>

        <Gallery items={MENU_LINKS} />
      </div>
    </article>
  );
}
