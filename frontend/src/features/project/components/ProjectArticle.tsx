import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { renderMarkdown } from "@/shared/components/renderMarkdown";
import { getProject, getProjects } from "../api/getProjects";
import { toProjectPath } from "../model/projectPath";
import { findNextProject } from "../model/projectView";
import styles from "./ProjectArticle.module.scss";
import { ProjectDetail } from "./ProjectDetail";
import { ProjectTile } from "./ProjectTile";

export async function ProjectArticle({ slug }: { slug: string }) {
  const project = await getProject(slug);
  if (!project) notFound();
  const story = project.content.trim() ? (await renderMarkdown(project.content, project.contentImages, "sections")).body : null;

  return (
    <>
      <ProjectDetail project={project} story={story} />
      {/* 다음 프로젝트를 가져오지 못해도 본문은 읽을 수 있어야 한다 */}
      <LoadBoundary fallback={<></>}>
        <Suspense>
          <NextProject currentId={project.id} />
        </Suspense>
      </LoadBoundary>
    </>
  );
}

async function NextProject({ currentId }: { currentId: string }) {
  const next = findNextProject(await getProjects(), currentId);
  if (!next) return null;

  return (
    <nav aria-labelledby="next-project">
      <Link className={styles.next} href={toProjectPath(next.slug)}>
        <span className={styles.label} id="next-project">
          다음 프로젝트
        </span>
        <ProjectTile project={next} />
        <span className={styles.name}>
          <b className={styles.title}>{next.title}</b>
          <span className={styles.line}>{next.summary}</span>
        </span>
        <IconArrowRight className={styles.arrow} aria-hidden="true" />
      </Link>
    </nav>
  );
}

export function ProjectArticleSkeleton() {
  return (
    <div role="status" aria-label="프로젝트를 불러오고 있습니다">
      <div className={styles.loading}>
        <div className={styles.loadingText}>
          <div className={styles.loadingTitle} />
          <div className={styles.loadingLine} />
          <div className={styles.loadingLine} />
          <div className={styles.loadingBody} />
        </div>
        <div className={styles.loadingMedia} />
      </div>
    </div>
  );
}
