import { sectionIds } from "@/shared/lib/sectionIds";
import { getTimeline } from "../api/getTimeline";
import { PixelEdge } from "./PixelEdge";
import styles from "./TimelineSection.module.scss";
import { TimelineExplorer } from "./TimelineExplorer";

export async function TimelineSection() {
  const timeline = await getTimeline();

  return (
    <section
      className={styles.section}
      id={sectionIds.timeline}
      aria-labelledby={`${sectionIds.timeline}-title`}
      data-part="timelineSection"
    >
      <div className={styles.wrap}>
        <TimelineExplorer
          titleId={`${sectionIds.timeline}-title`}
          items={timeline.items}
          asOf={timeline.asOf}
        />
      </div>
      <PixelEdge />
    </section>
  );
}
