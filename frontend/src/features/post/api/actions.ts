"use server";

import { refresh } from "next/cache";
import type { ReactNode } from "react";
import { type ActionResult, toFailure } from "@/shared/lib/actionResult";
import { requestAsAdmin, verifyAdminAction } from "@/shared/lib/adminSession";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import { renderPostBody } from "../components/renderPostBody";
import type { PostCategoryFormValues, PostRequest } from "../model/postForm";
import type { AdminPost, PostImage, PostStatus } from "../model/types";

const postPath = "/api/admin/posts";
const categoryPath = "/api/admin/post-categories";
// 색칠이 오래 걸리는 글이 서버를 붙잡지 않게 한다. 가장 긴 글의 몇 배다
const PREVIEW_MAX_LENGTH = 200_000;

const savedMessages: Record<PostStatus, string> = {
  draft: "초안으로 저장했습니다",
  scheduled: "예약했습니다. 공개 시각이 되면 저절로 보입니다",
  published: "저장했습니다. 공개 화면에 바로 보입니다",
};

export type SavePostResult = ActionResult & { post?: Pick<AdminPost, "id" | "publishedAt" | "contentImages"> };

// id가 없으면 새 글을 만든다
export async function savePost(id: string | undefined, request: PostRequest): Promise<SavePostResult> {
  try {
    const { id: savedId, status, publishedAt, contentImages } = await requestAsAdmin<AdminPost>(
      id ? `${postPath}/${encodeURIComponent(id)}` : postPath,
      { method: id ? "PUT" : "POST", body: request },
    );
    refresh();
    return { isSuccess: true, message: savedMessages[status], post: { id: savedId, publishedAt, contentImages } };
  } catch (error) {
    return toFailure(error);
  }
}

export async function deletePost(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${postPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

// 공개 글과 같은 길로 그린 화면을 돌려준다
export async function previewPost(content: string, images: readonly PostImage[]): Promise<{ body: ReactNode } | { message: string }> {
  try {
    await verifyAdminAction();
  } catch (error) {
    return { message: toFailure(error).message };
  }
  if (content.length > PREVIEW_MAX_LENGTH) return { message: "글이 너무 길어 미리 볼 수 없습니다. 저장은 됩니다" };
  return { body: (await renderPostBody(content, images)).body };
}

export async function createPostCategory(values: PostCategoryFormValues): Promise<ActionResult> {
  return writeAsAdmin(categoryPath, { method: "POST", body: values }, "추가했습니다");
}

export async function updatePostCategory(id: string, values: PostCategoryFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${categoryPath}/${encodeURIComponent(id)}`, { method: "PUT", body: values }, "저장했습니다");
}

export async function deletePostCategory(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${categoryPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function savePostCategoryOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${categoryPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
