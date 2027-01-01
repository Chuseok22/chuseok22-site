import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { requestBackend } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import { toFilterQuery, type PostFilter } from "../model/postFilter";
import type { PostPage, PostSummary } from "../model/types";

const RECENT_SIZE = 10;
// 백엔드가 한 번에 주는 최대 개수
const MAX_SIZE = 50;

function withMediaPath(post: PostSummary): PostSummary {
  const { coverImage } = post;
  return { ...post, coverImage: coverImage && { ...coverImage, url: toMediaPath(coverImage.url) } };
}

export async function getPosts(filter: Partial<PostFilter>, size: number): Promise<PostPage> {
  // 빌드할 때 백엔드를 부르지 않고 요청마다 가져온다
  await connection();
  const query = new URLSearchParams(toFilterQuery(filter));
  query.set("size", String(size));
  const page = await requestBackend<PostPage>(`/api/posts?${query}`);
  return { ...page, items: page.items.map(withMediaPath) };
}

export const getRecentPosts = cache(async () => (await getPosts({}, RECENT_SIZE)).items);

// sitemap이 쓴다
export async function getAllPosts(): Promise<readonly PostSummary[]> {
  const first = await getPosts({}, MAX_SIZE);
  const rest = await Promise.all(
    Array.from({ length: Math.max(first.totalPages - 1, 0) }, (_, index) => getPosts({ page: index + 2 }, MAX_SIZE)),
  );
  return [first, ...rest].flatMap((page) => page.items);
}
