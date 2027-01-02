import type { ReactNode } from "react";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getApproach } from "../api/getApproach";
import styles from "./Approach.module.scss";
import { ApproachEntry } from "./ApproachEntry";

function ApproachFrame({ children }: { children: ReactNode }) {
  return (
    <section
      className={styles.approach}
      id={sectionIds.approach}
      aria-labelledby="approach-title"
      data-part="approach"
    >
      <h2 className={styles.title} id="approach-title" data-part="approachTitle">
        How I Work
      </h2>
      {children}
    </section>
  );
}

export async function Approach() {
  const items = await getApproach();

  return (
    <ApproachFrame>
      {items.length === 0 ? <p className={styles.empty}>준비하고 있습니다.</p> : null}
      {items.map(({ id, title, body }) => (
        <ApproachEntry key={id} title={title} body={body} />
      ))}
      {items.length > 0 ? <small className={styles.draft}>※ 초안입니다</small> : null}
    </ApproachFrame>
  );
}

const loadingBody = ["일하는 방식을 불러오고 있습니다. ".repeat(5)];

export function ApproachSkeleton() {
  return (
    <ApproachFrame>
      {[1, 2, 3, 4].map((line) => (
        <div key={line} className={styles.loading}>
          <ApproachEntry title="일하는 방식" body={loadingBody} />
        </div>
      ))}
    </ApproachFrame>
  );
}
