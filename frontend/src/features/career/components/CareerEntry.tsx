import { Fragment, useId } from "react";
import { LabeledRow, LabeledRows } from "@/shared/components/LabeledRows";
import { Rich } from "@/shared/components/Rich";
import type { CareerEntry as CareerEntryModel } from "../model/types";
import styles from "./CareerEntry.module.scss";

export function CareerEntry({ entry }: { entry: Omit<CareerEntryModel, "id"> }) {
  const titleId = useId();

  return (
    <article className={styles.entry} aria-labelledby={titleId}>
      <header className={styles.heading}>
        <h3 className={styles.organization} id={titleId}>
          {entry.organization} <span className={styles.role}>{entry.role}</span>
        </h3>
        <span className={styles.period}>{entry.period}</span>
        <p className={styles.employer}>{entry.employer}</p>
      </header>
      <LabeledRows>
        {entry.features.map(({ title, body, statsTitle, stats = [], rows }, index) => (
          // 한 일, 숫자, 세부 항목에는 id가 없고 같은 글이 두 번 올 수 있다
          <Fragment key={index}>
            <LabeledRow label={title} headingLevel={4}>
              <p>
                <Rich value={body} />
              </p>
            </LabeledRow>
            {stats.length > 0 ? (
              <LabeledRow label={statsTitle || "숫자"} headingLevel={4}>
                <dl className={styles.stats}>
                  {stats.map((stat, statIndex) => (
                    <div className={styles.stat} key={statIndex}>
                      <dt>{stat.label}</dt>
                      <dd className={styles.statValue}>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </LabeledRow>
            ) : null}
            {rows.map((row, rowIndex) => (
              <LabeledRow key={rowIndex} label={row.label} note={row.summary} headingLevel={4}>
                <p>{row.body}</p>
              </LabeledRow>
            ))}
          </Fragment>
        ))}
      </LabeledRows>
    </article>
  );
}
