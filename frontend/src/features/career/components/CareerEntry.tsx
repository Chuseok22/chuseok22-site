import { useId } from "react";
import { Rich } from "@/shared/components/Rich";
import type { CareerEntry as CareerEntryModel } from "../model/types";
import styles from "./CareerEntry.module.scss";
import { CareerFold } from "./CareerFold";

interface CareerEntryProps {
  entry: Omit<CareerEntryModel, "id">;
  // 넓은 화면 안의 좁은 칸(관리자 미리보기)에서도 모바일처럼 쌓는다
  isCompact?: boolean;
}

export function CareerEntry({ entry, isCompact = false }: CareerEntryProps) {
  const titleId = useId();

  return (
    <article className={isCompact ? `${styles.entry} ${styles.compact}` : styles.entry} aria-labelledby={titleId}>
      <header className={styles.heading}>
        <div className={styles.employer}>
          {/* 기관 로고 자리. 이미지가 생기면 이 칸에 넣는다 */}
          <span className={styles.logo} aria-hidden="true" />
          <h3 className={styles.organization} id={titleId} data-part="coachH3">
            {entry.organization}
          </h3>
          <span className={styles.role}>{entry.role}</span>
        </div>
        <div className={styles.tenure}>
          <p className={styles.employerName}>{entry.employer}</p>
          <span className={styles.period}>{entry.period}</span>
        </div>
      </header>
      {entry.features.map(({ title, body, statsTitle, stats = [], rows }, index) => (
        // 한 일, 숫자, 펼침 항목에는 id가 없고 같은 글이 두 번 올 수 있다
        <section className={styles.feature} key={index}>
          <div className={stats.length > 0 ? styles.overview : `${styles.overview} ${styles.overviewSingle}`}>
            <div>
              <h4 className={styles.featureTitle}>{title}</h4>
              <p className={styles.featureBody}>
                <Rich value={body} />
              </p>
            </div>
            {stats.length > 0 ? (
              <div className={styles.card}>
                {statsTitle ? <h5 className={styles.cardTitle}>{statsTitle}</h5> : null}
                <dl className={styles.stats}>
                  {stats.map((stat, statIndex) => (
                    <div className={styles.stat} key={statIndex}>
                      <dt className={styles.statLabel}>{stat.label}</dt>
                      <dd className={styles.statValue}>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
          <CareerFold rows={rows} isCompact={isCompact} />
        </section>
      ))}
    </article>
  );
}
