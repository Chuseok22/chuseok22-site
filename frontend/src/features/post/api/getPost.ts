import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { BackendError, requestBackend, requestBackendResponse } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import { isPostSlug } from "../model/postPath";
import type { Post } from "../model/types";

// 초안, 예약, 없는 글은 모두 null이다. 메타데이터와 본문이 함께 부르므로 한 요청 안에서는 한 번만 가져온다
export const getPost = cache(async (slug: string): Promise<Post | null> => {
  await connection();
  if (!isPostSlug(slug)) return null;
  try {
    const post = await requestBackend<Post>(`/api/posts/${slug}`);
    const { coverImage } = post;
    return { ...post, coverImage: coverImage && { ...coverImage, url: toMediaPath(coverImage.url) } };
  } catch (error) {
    if (error instanceof BackendError && error.status === 404) return null;
    throw error;
  }
});

// proxy가 화면을 보내기 전에 404를 정하려고 쓴다. 백엔드는 HEAD를 열어 두지 않아 GET의 상태만 보고 본문은 버린다
export async function isMissingPost(slug: string): Promise<boolean> {
  if (!isPostSlug(slug)) return true;
  const response = await requestBackendResponse(`/api/posts/${slug}`);
  await response.body?.cancel();
  return response.status === 404;
}
