import { forwardRef } from "react";
import { Link } from "react-router-dom";
import styles from "./home-title.module.css";

/**
 * The static type composition. Each line is its own block so it can be
 * placed independently. "aliya" is a real link to the menu page.
 */
export const HomeTitle = forwardRef<HTMLHeadingElement>(function HomeTitle(_props, ref) {
  return (
    <h1 ref={ref} className={styles.title}>
      <span className={`${styles.line} ${styles.hey}`}>hey, i am</span>
      <span className={`${styles.line} ${styles.name}`}>
        <Link to="/menu" className={styles.nameLink} aria-label="aliya — open menu">
          aliya
        </Link>
        ,
      </span>
      <span className={`${styles.line} ${styles.role}`}>a software</span>
      <span className={`${styles.line} ${styles.role} ${styles.roleEnd}`}>
        engineer <span className={styles.aside}>(ig...)</span>
      </span>
    </h1>
  );
});
