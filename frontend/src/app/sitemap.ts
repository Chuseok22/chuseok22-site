import type { MetadataRoute } from "next";
import { getAllPosts } from "@/features/post/api/getPosts";
import { blogPath, toPostPath } from "@/features/post/model/postPath";
import { getProjects } from "@/features/project/api/getProjects";
import { toProjectPath } from "@/features/project/model/projectPath";
import { toAbsoluteUrl } from "@/shared/lib/site";

// 글이나 프로젝트를 가져오지 못하면 오류로 답한다. 빈 목록을 주면 검색 엔진이 사라진 것으로 본다
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getAllPosts()]);
  return [
    { url: toAbsoluteUrl("/") },
    ...projects.map((project) => ({ url: toAbsoluteUrl(toProjectPath(project.slug)) })),
    { url: toAbsoluteUrl(blogPath) },
    ...posts.map((post) => ({ url: toAbsoluteUrl(toPostPath(post.slug)), lastModified: post.updatedAt })),
  ];
}
