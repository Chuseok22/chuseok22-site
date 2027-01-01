import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { SplitSection } from "@/shared/components/SplitSection";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getAwards } from "../api/getAwards";
import styles from "./AwardsSection.module.scss";
import { AwardYearGroup } from "./AwardYearGroup";

async function AwardYears() {
  const years = await getAwards();
  if (years.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;
  return years.map(({ year, items }) => <AwardYearGroup key={year} year={year} items={items} />);
}

const loadingItems = [1, 2, 3, 4, 5].map((line) => ({
  id: String(line),
  title: "수상",
  description: "수상 내용을 불러오고 있습니다",
  source: "수여 기관",
  date: "",
}));

// 제목은 늘 보이게 두고 목록만 기다린다. 위쪽 메뉴의 링크가 갈 곳이 남는다
export function AwardsSection() {
  return (
    <SplitSection id={sectionIds.awards} title="Awards" parts={{ section: "awardsSection", title: "honorsTitle" }}>
      <LoadBoundary>
        <Suspense
          fallback={
            <div className={styles.loading}>
              <AwardYearGroup year="" items={loadingItems} />
            </div>
          }
        >
          <AwardYears />
        </Suspense>
      </LoadBoundary>
    </SplitSection>
  );
}
