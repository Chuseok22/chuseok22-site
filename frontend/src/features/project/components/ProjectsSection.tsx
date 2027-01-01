import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getProjects } from "../api/getProjects";
import type { Project } from "../model/types";
import { ProjectCase } from "./ProjectCase";
import styles from "./ProjectsSection.module.scss";

// 제목은 내용을 기다리지 않고 보여 준다. 불러오지 못해도 위쪽 메뉴의 링크가 갈 곳이 남는다
export function ProjectsSection() {
  return (
    <section
      className={styles.section}
      id={sectionIds.work}
      aria-labelledby="work-title"
      data-part="teamSection"
    >
      <div className={styles.wrap}>
        <h2 className={styles.title} id="work-title" data-part="teamTitle">
          TEAM PROJECTS
        </h2>
        <LoadBoundary>
          <Suspense fallback={<ProjectsSkeleton />}>
            <ProjectCases />
          </Suspense>
        </LoadBoundary>
      </div>
    </section>
  );
}

async function ProjectCases() {
  const projects = await getProjects();
  if (projects.length === 0) return <p className={styles.empty}>준비하고 있습니다.</p>;
  return projects.map((project) => <ProjectCase key={project.id} project={project} />);
}

const loadingProject: Project = {
  id: "loading",
  kicker: "분류",
  title: "프로젝트\n(Project)",
  paragraphs: Array.from({ length: 3 }, () => ["프로젝트를 불러오고 있습니다. ".repeat(7)]),
  facts: Array.from({ length: 3 }, () => ({ label: "역할", value: "불러오고 있습니다" })),
  links: [],
  techGroups: Array.from({ length: 2 }, () => ({ label: "기술", items: ["불러오고 있습니다"] })),
  slides: [{ caption: "화면", alt: "", imageUrl: null, storedFileId: null }],
  detailGroups: Array.from({ length: 2 }, () => ({
    title: "상세",
    rows: Array.from({ length: 3 }, () => ({ label: "항목", summary: "요약", body: "" })),
  })),
};

function ProjectsSkeleton() {
  return (
    <div className={styles.loading}>
      <ProjectCase project={loadingProject} />
      <ProjectCase project={loadingProject} />
    </div>
  );
}
