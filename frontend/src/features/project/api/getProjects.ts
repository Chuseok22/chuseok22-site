import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { BackendError, requestBackend, requestBackendResponse } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import { isSlug } from "@/shared/lib/slug";
import type { Project } from "../model/types";

const path = "/api/projects";

function withMediaPaths(project: Project): Project {
  return {
    ...project,
    slides: project.slides.map((slide) => ({ ...slide, imageUrl: slide.imageUrl && toMediaPath(slide.imageUrl) })),
  };
}

export async function getProjects(): Promise<Project[]> {
  // 빌드할 때 백엔드를 부르지 않고 요청마다 가져온다
  await connection();
  return (await requestBackend<Project[]>(path)).map(withMediaPaths);
}

// 없으면 null이다. 메타데이터와 본문이 함께 부르므로 한 요청 안에서는 한 번만 가져온다
export const getProject = cache(async (slug: string): Promise<Project | null> => {
  await connection();
  if (!isSlug(slug)) return null;
  try {
    return withMediaPaths(await requestBackend<Project>(`${path}/${slug}`));
  } catch (error) {
    if (error instanceof BackendError && error.status === 404) return null;
    throw error;
  }
});

// proxy가 화면을 보내기 전에 404를 정하려고 쓴다. 백엔드는 HEAD를 열어 두지 않아 GET의 상태만 보고 본문은 버린다
export async function isMissingProject(slug: string): Promise<boolean> {
  if (!isSlug(slug)) return true;
  const response = await requestBackendResponse(`${path}/${slug}`);
  await response.body?.cancel();
  return response.status === 404;
}
