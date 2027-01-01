import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deletePostCategory, savePostCategoryOrder } from "../api/actions";
import { getAdminPostCategories } from "../api/getAdminPosts";
import { postCategoryAdminPath } from "../model/postForm";

export async function PostCategoryList() {
  await requireAdmin();
  const categories = await getAdminPostCategories();
  return (
    <AdminSortableList
      title="글 분류"
      items={categories.map(({ id, name, slug, postCount }) => ({ id, title: name, summary: `${slug} · 글 ${postCount}개` }))}
      basePath={postCategoryAdminPath}
      emptyMessage="아직 분류가 없습니다. 글을 쓰려면 분류가 하나 이상 있어야 합니다."
      onSaveOrder={savePostCategoryOrder}
      onDelete={deletePostCategory}
    />
  );
}
