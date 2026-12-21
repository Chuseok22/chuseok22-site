import type { ReactNode } from "react";
import { sectionIds } from "@/shared/lib/sectionIds";
import styles from "./IntroGrid.module.scss";

export function IntroGrid({ hero, approach }: { hero: ReactNode; approach: ReactNode }) {
  return (
    <section className={styles.intro} id={sectionIds.intro} aria-label="소개">
      {hero}
      {approach}
    </section>
  );
}
