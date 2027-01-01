import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getTimeline } from "../api/getTimeline";
import { PixelEdge } from "./PixelEdge";
import { TimelineExplorer } from "./TimelineExplorer";
import { TimelineHeading } from "./TimelineHeading";
import styles from "./TimelineSection.module.scss";

async function Timeline() {
  const { asOf, items } = await getTimeline();
  if (asOf === null || items.length === 0) return <TimelineHeading note="준비하고 있습니다." />;
  return <TimelineExplorer items={items} asOf={asOf} />;
}

// 불러오지 못해도 영역과 푸터로 이어지는 장식은 남긴다
export function TimelineSection() {
  return (
    <section className={styles.section} id={sectionIds.timeline} aria-label="Timeline" data-part="timelineSection">
      <div className={styles.wrap}>
        <LoadBoundary>
          <Suspense fallback={<TimelineHeading note="불러오고 있습니다." />}>
            <Timeline />
          </Suspense>
        </LoadBoundary>
      </div>
      <PixelEdge />
    </section>
  );
}
