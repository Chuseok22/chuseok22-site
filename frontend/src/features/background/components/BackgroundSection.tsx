import { DateText } from "@/shared/components/DateText";
import { SplitSection } from "@/shared/components/SplitSection";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getBackground } from "../api/getBackground";
import styles from "./BackgroundSection.module.scss";

export async function BackgroundSection() {
  const { groups, qualifications } = await getBackground();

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
      {groups.map((group) => (
        <div className={styles.group} key={group.title} data-part="recordGroup">
          <h3 className={styles.groupTitle} data-part="recordH3">
            {group.title}
          </h3>
          {group.rows.map((row) => (
            <article className={styles.row} key={`${row.period}-${row.title}`} data-part="historyRow">
              <h4 className={styles.rowTitle} data-part="historyTitle">
                {row.title}
              </h4>
              <p className={styles.period}>{row.period}</p>
              <span className={styles.logo} aria-hidden="true" />
              {row.description && <p className={styles.description}>{row.description}</p>}
            </article>
          ))}
        </div>
      ))}
      <div className={styles.group} data-part="recordGroup">
        <h3 className={styles.groupTitle} data-part="recordH3">
          자격·어학
        </h3>
        {qualifications.map((qualification) => (
          <article className={styles.qualification} key={qualification.name} data-part="qualification">
            <h4 className={styles.qualificationName}>
              <span>{qualification.name}</span>
              <span className={styles.qualificationDescription}>{qualification.description}</span>
            </h4>
            <div className={styles.qualificationMeta}>
              <span>{qualification.issuer}</span>
              <DateText className={styles.date} label={qualification.date} />
            </div>
          </article>
        ))}
      </div>
    </SplitSection>
  );
}
