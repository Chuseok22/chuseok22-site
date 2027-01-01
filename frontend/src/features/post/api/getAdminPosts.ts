import "server-only";
import { readAsAdmin } from "@/shared/lib/adminSession";
import { BackendError } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import { type PostFilter, toFilterQuery } from "../model/postFilter";
import type { AdminPost, AdminPostSummary, PostCategory, PostPage, PostStatus } from "../model/types";

const path = "/api/admin/posts";

// status가 없으면 초안과 예약까지 모두 준다
export async function getAdminPosts(
  filter: Partial<PostFilter> & { status?: PostStatus },
  size: number,
): Promise<PostPage<AdminPostSummary>> {
  const query = new URLSearchParams(toFilterQuery(filter));
  if (filter.status) query.set("status", filter.status);
  query.set("size", String(size));
  return readAsAdmin(`${path}?${query}`);
}

export async function getAdminPost(id: string): Promise<AdminPost | null> {
  try {
    const post = await readAsAdmin<AdminPost>(`${path}/${encodeURIComponent(id)}`);
    const { coverImage } = post;
    return { ...post, coverImage: coverImage && { ...coverImage, url: toMediaPath(coverImage.url) } };
  } catch (error) {
    // id 모양이 아니면 400이다. 둘 다 없는 글이다
    if (error instanceof BackendError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
}

// 글이 없거나 초안만 있는 분류까지 준다. postCount도 모든 글을 센다
export async function getAdminPostCategories(): Promise<readonly PostCategory[]> {
  return readAsAdmin("/api/admin/post-categories");
}
