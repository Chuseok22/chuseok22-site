import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { toProjectPath } from "../model/projectPath";
import { toSummaryTech } from "../model/projectView";
import type { Project } from "../model/types";
import styles from "./ProjectSummary.module.scss";
import { ProjectTile } from "./ProjectTile";

// 홈 목록의 한 줄. 줄 어디를 눌러도 상세 화면으로 간다
export function ProjectSummary({ project }: { project: Project }) {
  const { title, role, summary, achievement, workTitle, workItems } = project;
  const tech = toSummaryTech(project.techGroups);

  return (
    <article className={styles.summary}>
      <div className={styles.columns}>
        <ProjectTile project={project} />
        <div className={styles.main}>
          <h3 className={styles.title}>
            <Link className={styles.link} href={toProjectPath(project.slug)}>
              {title}
            </Link>
          </h3>
          {role || tech ? (
            <p className={styles.meta}>
              {role ? <span>{role}</span> : null}
              {tech ? <span>{tech}</span> : null}
            </p>
          ) : null}
          {summary ? <p className={styles.line}>{summary}</p> : null}
          {achievement ? <p className={styles.achievement}>{achievement}</p> : null}
        </div>
        <div className={styles.work}>
          {workTitle ? <h4 className={styles.workTitle}>{workTitle}</h4> : null}
          {workItems.length > 0 ? (
            <ul className={styles.workItems}>
              {workItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <IconArrowRight className={styles.arrow} aria-hidden="true" />
      </div>
    </article>
  );
}
