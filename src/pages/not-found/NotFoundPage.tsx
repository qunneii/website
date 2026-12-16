import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle.ts";
import styles from "./not-found.module.css";

export function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <article className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.lede}>
        <Link to="/">Back to home</Link>
      </p>
    </article>
  );
}
