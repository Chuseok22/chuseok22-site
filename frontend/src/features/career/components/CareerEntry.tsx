import { Rich } from "@/shared/components/Rich";
import type { CareerEntry as CareerEntryModel } from "../model/types";
import styles from "./CareerEntry.module.scss";
import { CareerFold } from "./CareerFold";

export function CareerEntry({ entry }: { entry: CareerEntryModel }) {
  return (
    <article className={styles.entry} aria-labelledby={`${entry.id}-title`}>
      <header className={styles.heading}>
        <div className={styles.employer}>
          {/* 기관 로고 자리. 이미지가 생기면 이 칸에 넣는다 */}
          <span className={styles.logo} aria-hidden="true" />
          <h3 className={styles.organization} id={`${entry.id}-title`} data-part="coachH3">
            {entry.organization}
          </h3>
          <span className={styles.role}>{entry.role}</span>
        </div>
        <div className={styles.tenure}>
          <p className={styles.employerName}>{entry.employer}</p>
          <span className={styles.period}>{entry.period}</span>
        </div>
      </header>
      {entry.features.map((feature) => (
        <section className={styles.feature} key={feature.title}>
          <div className={feature.stats ? styles.overview : `${styles.overview} ${styles.overviewSingle}`}>
            <div>
              <h4 className={styles.featureTitle}>{feature.title}</h4>
              <p className={styles.featureBody}>
                <Rich value={feature.body} />
              </p>
            </div>
            {feature.stats && (
              <div className={styles.card}>
                {feature.statsTitle && <h5 className={styles.cardTitle}>{feature.statsTitle}</h5>}
                <dl className={styles.stats}>
                  {feature.stats.map((stat) => (
                    <div className={styles.stat} key={stat.label}>
                      <dt className={styles.statLabel}>{stat.label}</dt>
                      <dd className={styles.statValue}>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
          <CareerFold rows={feature.rows} />
        </section>
      ))}
    </article>
  );
}
