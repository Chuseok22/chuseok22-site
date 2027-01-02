import { LabeledRow, LabeledRows } from "@/shared/components/LabeledRows";
import { Rich } from "@/shared/components/Rich";
import { toProjectImages } from "../model/projectView";
import type { Project } from "../model/types";
import styles from "./ProjectDetail.module.scss";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectPanelView } from "./ProjectPanelView";
import { TechStack } from "./TechStack";

export function ProjectDetail({ project }: { project: Project }) {
  const { kicker, title, englishName, facts, links, paragraphs, achievement, panel, detailGroups, techGroups } = project;
  const images = toProjectImages(project.slides);
  const shownPanel = images.length === 0 ? panel : undefined;
  const hasMedia = images.length > 0 || shownPanel !== undefined;
  // 숫자 패널이 성과와 같은 숫자를 이미 크게 보여 준다
  const hasAchievement = Boolean(achievement) && shownPanel?.kind !== "figures";

  return (
    <article className={styles.detail}>
      <div className={hasMedia ? `${styles.top} ${styles.withMedia}` : styles.top}>
        <div className={styles.text}>
          <header>
            <p className={styles.kicker}>{kicker}</p>
            <h1 className={styles.title}>
              {title} {englishName ? <span className={styles.englishName}>{englishName}</span> : null}
            </h1>
          </header>
          {facts.length > 0 ? (
            <dl className={styles.facts}>
              {facts.map((fact, index) => (
                <div className={styles.fact} key={index}>
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd className={styles.factValue}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <div className={styles.paragraphs}>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>
                <Rich value={paragraph} />
              </p>
            ))}
          </div>
          {links.length > 0 ? (
            <ul className={styles.links}>
              {links.map((link, index) => (
                <li key={index}>
                  <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {images.length > 0 ? <ProjectGallery images={images} label={title} /> : null}
        {shownPanel ? <ProjectPanelView panel={shownPanel} /> : null}
      </div>
      {hasAchievement ? <p className={styles.achievement}>{achievement}</p> : null}
      {detailGroups.map((group, index) => (
        <section className={styles.section} key={index}>
          <h2 className={styles.sectionTitle}>{group.title}</h2>
          <LabeledRows>
            {group.rows.map((row, rowIndex) => (
              <LabeledRow key={rowIndex} label={row.label} note={row.summary}>
                <p>{row.body}</p>
              </LabeledRow>
            ))}
          </LabeledRows>
        </section>
      ))}
      {techGroups.length > 0 ? (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>사용 기술</h2>
          <TechStack groups={techGroups} />
        </section>
      ) : null}
    </article>
  );
}
