import { useRef } from "react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle.ts";
import { HomeTitle } from "./components/HomeTitle.tsx";
import { NavPills } from "./components/NavPills.tsx";
import styles from "./home.module.css";

export function HomePage() {
  useDocumentTitle("aliya");
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <article className={styles.page}>
      <NavPills avoidRef={titleRef} />
      <HomeTitle ref={titleRef} />
    </article>
  );
}
