import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getProjects } from "../api/getProjects";
import { loadingProject } from "../model/loadingProject";
import styles from "./ProjectsSection.module.scss";
import { ProjectSummary } from "./ProjectSummary";

// 제목은 내용을 기다리지 않고 보여 준다. 불러오지 못해도 위쪽 메뉴의 링크가 갈 곳이 남는다
export function ProjectsSection() {
  const titleId = `${sectionIds.projects}-title`;

  return (
    <section className={styles.section} id={sectionIds.projects} aria-labelledby={titleId}>
      <div className={styles.wrap}>
        <h2 className={styles.title} id={titleId}>
          Projects
        </h2>
        <LoadBoundary>
          <Suspense fallback={<ProjectsSkeleton />}>
            <ProjectSummaries />
          </Suspense>
        </LoadBoundary>
      </div>
    </section>
  );
}

async function ProjectSummaries() {
  const projects = await getProjects();
  if (projects.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;
  return projects.map((project) => <ProjectSummary key={project.id} project={project} />);
}

function ProjectsSkeleton() {
  return (
    <div className={styles.loading}>
      <ProjectSummary project={loadingProject} />
      <ProjectSummary project={loadingProject} />
    </div>
  );
}
