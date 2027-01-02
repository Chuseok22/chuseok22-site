"use server";

import { refresh } from "next/cache";
import { type ActionResult, toFailure } from "@/shared/lib/actionResult";
import { requestAsAdmin } from "@/shared/lib/adminSession";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { PostCategoryFormValues, PostRequest } from "../model/postForm";
import type { AdminPost, PostStatus } from "../model/types";

const postPath = "/api/admin/posts";
const categoryPath = "/api/admin/post-categories";

const savedMessages: Record<PostStatus, string> = {
  draft: "초안으로 저장했습니다",
  scheduled: "예약했습니다. 공개 시각이 되면 저절로 보입니다",
  published: "저장했습니다. 공개 화면에 바로 보입니다",
};

export type SavePostResult = ActionResult & { post?: Pick<AdminPost, "id" | "publishedAt"> };

// id가 없으면 새 글을 만든다
export async function savePost(id: string | undefined, request: PostRequest): Promise<SavePostResult> {
  try {
    const { id: savedId, status, publishedAt } = await requestAsAdmin<AdminPost>(
      id ? `${postPath}/${encodeURIComponent(id)}` : postPath,
      { method: id ? "PUT" : "POST", body: request },
    );
    refresh();
    return { isSuccess: true, message: savedMessages[status], post: { id: savedId, publishedAt } };
  } catch (error) {
    return toFailure(error);
  }
}

export async function deletePost(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${postPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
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
