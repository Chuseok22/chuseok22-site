import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getCareer } from "../api/getCareer";
import { CareerEntry } from "./CareerEntry";
import styles from "./CareerSection.module.scss";

// 제목은 늘 보이게 두고 목록만 기다린다. 위쪽 메뉴의 링크가 갈 곳이 남는다
export function CareerSection() {
  return (
    <section
      className={styles.section}
      id={sectionIds.career}
      aria-labelledby="career-title"
      data-part="careerSection"
    >
      <div className={styles.wrap}>
        <h2 className={styles.title} id="career-title" data-part="careerTitle">
          EXPERIENCE
        </h2>
        <LoadBoundary>
          <Suspense fallback={<CareerSkeleton />}>
            <CareerEntries />
          </Suspense>
        </LoadBoundary>
      </div>
    </section>
  );
}

async function CareerEntries() {
  const entries = await getCareer();
  if (entries.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;
  return entries.map((entry) => <CareerEntry key={entry.id} entry={entry} />);
}

const loadingEntry = {
  organization: "기관",
  role: "역할",
  employer: "소속",
  period: "기간",
  features: [{ title: "한 일", body: ["경력을 불러오고 있습니다. ".repeat(5)], rows: [] }],
};

function CareerSkeleton() {
  return (
    <div className={styles.loading}>
      <CareerEntry entry={loadingEntry} />
      <CareerEntry entry={loadingEntry} />
    </div>
  );
}
