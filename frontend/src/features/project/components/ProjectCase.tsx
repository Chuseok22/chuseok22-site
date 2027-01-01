import { Accordion } from "@/shared/components/Accordion";
import { Rich } from "@/shared/components/Rich";
import type { Project } from "../model/types";
import styles from "./ProjectCase.module.scss";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectPanelView } from "./ProjectPanelView";
import { TechStack } from "./TechStack";

interface ProjectCaseProps {
  project: Project;
  // 좁은 자리(관리자 미리보기)에서는 화면이 넓어도 한 열로 쌓는다
  isStacked?: boolean;
}

export function ProjectCase({ project, isStacked = false }: ProjectCaseProps) {
  const heading = `${project.id}-title`;

  return (
    <article className={isStacked ? `${styles.case} ${styles.stacked}` : styles.case} aria-labelledby={heading}>
      <p className={styles.kicker} data-part="kicker">
        {project.kicker}
      </p>
      <div className={styles.columns} data-part="columns">
        <div className={styles.textColumn}>
          <header>
            <h3 className={styles.title} id={heading} data-part="caseH3">
              {project.title}
            </h3>
            {project.paragraphs.map((paragraph, index) => (
              <p className={styles.lead} key={index} data-part="lead">
                <Rich value={paragraph} />
              </p>
            ))}
            <dl className={styles.facts}>
              {project.facts.map((fact, index) => (
                <div className={styles.fact} key={index}>
                  <dt className={styles.factLabel} data-part="factsDt">
                    {fact.label}
                  </dt>
                  <dd className={styles.factValue} data-part="factsDd">
                    {fact.value}
                  </dd>
                </div>
              ))}
              {project.links.length > 0 && (
                <div className={styles.fact}>
                  <dt className={styles.factLabel}>링크</dt>
                  <dd className={styles.factValue}>
                    {project.links.map((link, index) => (
                      <span key={index}>
                        {index > 0 && " · "}
                        <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </header>
          {project.techGroups.length > 0 && <TechStack groups={project.techGroups} />}
        </div>
        <div className={styles.mediaColumn}>
          <div data-part="exhibit">
            <ProjectGallery
              slides={project.slides}
              label={project.title.replace("\n", " ")}
              placeholderPanel={project.panel ? <ProjectPanelView panel={project.panel} /> : undefined}
            />
          </div>
          <div className={styles.details}>
            {project.detailGroups.map((group, index) => (
              <section key={index}>
                <h4 className={styles.groupTitle} data-part="caseGroup">
                  {group.title}
                </h4>
                <Accordion rows={group.rows} parts={{ summary: "detailSummary", copy: "detailCopy" }} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
