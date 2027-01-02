"use server";

import type { ReactNode } from "react";
import { type MarkdownLayout, renderMarkdown } from "../components/renderMarkdown";
import { toFailure } from "./actionResult";
import { verifyAdminAction } from "./adminSession";
import type { SizedImage } from "./storedImage";

// 색칠이 오래 걸리는 글이 서버를 붙잡지 않게 한다. 가장 긴 글의 몇 배다
const PREVIEW_MAX_LENGTH = 200_000;

// 공개 화면과 같은 길로 그린 화면을 돌려준다
export async function previewMarkdown(
  content: string,
  images: readonly SizedImage[],
  layout: MarkdownLayout,
): Promise<{ body: ReactNode } | { message: string }> {
  try {
    await verifyAdminAction();
  } catch (error) {
    return { message: toFailure(error).message };
  }
  if (content.length > PREVIEW_MAX_LENGTH) return { message: "글이 너무 길어 미리 볼 수 없습니다. 저장은 됩니다" };
  return { body: (await renderMarkdown(content, images, layout)).body };
}
