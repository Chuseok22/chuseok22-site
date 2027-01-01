import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { SplitSection } from "@/shared/components/SplitSection";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getBackground } from "../api/getBackground";
import { BackgroundGroup } from "./BackgroundGroup";
import styles from "./BackgroundSection.module.scss";
import { QualificationEntry } from "./QualificationEntry";
import { RecordGroupEntry } from "./RecordGroupEntry";

// 제목은 내용을 기다리지 않고 보여 준다. 불러오지 못해도 위쪽 메뉴의 링크가 갈 곳이 남는다
export function BackgroundSection() {
  return (
    <SplitSection
      id={sectionIds.background}
      title={
        <>
          Education &amp;
          <br />
          Activities
        </>
      }
      compactTitle
      parts={{ section: "bgSection", title: "bgTitle" }}
    >
      <LoadBoundary>
        <Suspense fallback={<BackgroundSkeleton />}>
          <BackgroundGroups />
        </Suspense>
      </LoadBoundary>
    </SplitSection>
  );
}

async function BackgroundGroups() {
  const { groups, qualifications } = await getBackground();
  if (groups.length === 0 && qualifications.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;

  return (
    <div className={styles.groups}>
      {groups.map(({ id, title, rows }) => (
        <RecordGroupEntry key={id} title={title} rows={rows} />
      ))}
      {qualifications.length > 0 ? (
        <BackgroundGroup title="자격·어학">
          {qualifications.map(({ id, ...qualification }) => (
            <QualificationEntry key={id} {...qualification} />
          ))}
        </BackgroundGroup>
      ) : null}
    </div>
  );
}

const loadingRows = Array.from({ length: 4 }, () => ({ period: "기간", title: "불러오고 있습니다", description: "설명" }));

function BackgroundSkeleton() {
  return (
    <div className={`${styles.groups} ${styles.loading}`}>
      <RecordGroupEntry title="학력" rows={loadingRows} />
      <RecordGroupEntry title="활동" rows={loadingRows} />
    </div>
  );
}
