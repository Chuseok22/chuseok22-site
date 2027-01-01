import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getAdminPost, getAdminPostCategories } from "../api/getAdminPosts";
import { emptyPost, toPostFormValues } from "../model/postForm";
import { PostForm } from "./PostForm";
import { renderPostBody } from "./renderPostBody";

// id가 없으면 새 글을 쓴다
export async function PostEditor({ id }: { id?: string }) {
  await requireAdmin();
  const [post, categories] = await Promise.all([id ? getAdminPost(id) : null, getAdminPostCategories()]);
  if (id && !post) notFound();
  const contentImages = post?.contentImages ?? [];
  // 첫 미리보기를 여기서 그려 두면 본문의 스타일도 이 화면과 함께 내려간다
  const { body } = await renderPostBody(post?.content ?? "", contentImages);

  return (
    <PostForm
      // 다른 글로 옮기면 입력과 미리보기를 새로 시작한다
      key={id ?? "new"}
      id={id}
      status={post?.status ?? "draft"}
      initialValues={post ? toPostFormValues(post) : emptyPost}
      initialImages={contentImages}
      initialPreview={body}
      categories={categories}
    />
  );
}
