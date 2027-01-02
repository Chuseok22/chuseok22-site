import type { Metadata } from "next";
import { Suspense } from "react";
import { getProject } from "@/features/project/api/getProjects";
import { ProjectArticle, ProjectArticleSkeleton } from "@/features/project/components/ProjectArticle";
import { toProjectPath } from "@/features/project/model/projectPath";
import { toProjectImages } from "@/features/project/model/projectView";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { siteName } from "@/shared/lib/site";

// 프로젝트를 가져오지 못하면 루트의 기본 제목을 쓴다. 안내는 본문이 맡는다
export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug).catch(() => null);
  if (!project) return {};
  const { title } = project;
  const description = project.summary || project.kicker;
  const path = toProjectPath(project.slug);
  const [image] = toProjectImages(project.slides);
  return {
    title: `${title} — ${siteName}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title,
      description,
      url: path,
      siteName,
      locale: "ko_KR",
      images: image ? [{ url: image.url, width: image.width, height: image.height }] : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary" },
  };
}

async function RequestedProject({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  return <ProjectArticle slug={(await params).slug} />;
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <LoadBoundary>
      <Suspense fallback={<ProjectArticleSkeleton />}>
        <RequestedProject params={params} />
      </Suspense>
    </LoadBoundary>
  );
}
