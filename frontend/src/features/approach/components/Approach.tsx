import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { SplitSection } from "@/shared/components/SplitSection";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getApproach } from "../api/getApproach";
import styles from "./Approach.module.scss";
import { ApproachEntry } from "./ApproachEntry";

// 제목은 내용을 기다리지 않고 보여 준다. 불러오지 못해도 위쪽 메뉴의 링크가 갈 곳이 남는다
export function Approach() {
  return (
    <SplitSection id={sectionIds.approach} title="How I Work" parts={{ section: "approach", title: "approachTitle" }}>
      <LoadBoundary>
        <Suspense fallback={<ApproachSkeleton />}>
          <ApproachEntries />
        </Suspense>
      </LoadBoundary>
    </SplitSection>
  );
}

async function ApproachEntries() {
  const items = await getApproach();
  if (items.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;

  return (
    <>
      <div className={styles.entries}>
        {items.map(({ id, title, body }) => (
          <ApproachEntry key={id} title={title} body={body} />
        ))}
      </div>
      <small className={styles.draft}>※ 초안입니다</small>
    </>
  );
}

const loadingBody = ["일하는 방식을 불러오고 있습니다. ".repeat(5)];

function ApproachSkeleton() {
  return (
    <div className={`${styles.entries} ${styles.loading}`}>
      {[1, 2, 3, 4].map((line) => (
        <ApproachEntry key={line} title="일하는 방식" body={loadingBody} />
      ))}
    </div>
  );
}
