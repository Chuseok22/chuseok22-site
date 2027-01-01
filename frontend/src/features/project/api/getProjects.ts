import "server-only";
import { connection } from "next/server";
import { requestBackend } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import type { Project } from "../model/types";

export async function getProjects(): Promise<Project[]> {
  // 빌드할 때 백엔드를 부르지 않고 요청마다 가져온다
  await connection();
  const projects = await requestBackend<Project[]>("/api/projects");
  return projects.map((project) => ({
    ...project,
    slides: project.slides.map((slide) => ({ ...slide, imageUrl: slide.imageUrl && toMediaPath(slide.imageUrl) })),
  }));
}
