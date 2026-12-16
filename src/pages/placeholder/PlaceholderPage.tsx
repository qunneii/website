import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle.ts";
import styles from "./placeholder.module.css";

type PlaceholderPageProps = {
  title: string;
};

/** Stand-in for a page that isn't designed yet: shows only its own label and a way back. */
export function PlaceholderPage({ title }: PlaceholderPageProps) {
  useDocumentTitle(title);

  return (
    <article className={styles.page}>
      <Link to="/menu" viewTransition className={styles.back}>
        ← back
      </Link>
      <h1 className={styles.title}>{title}</h1>
    </article>
  );
}
