import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { HeroSkeleton } from "./HeroSkeleton";
import styles from "./IntroSection.module.scss";
import { ProfileHero } from "./ProfileHero";

export function IntroSection() {
  return (
    <section className={styles.intro} id={sectionIds.intro} aria-label="소개">
      <LoadBoundary>
        <Suspense fallback={<HeroSkeleton />}>
          <ProfileHero />
        </Suspense>
      </LoadBoundary>
    </section>
  );
}
