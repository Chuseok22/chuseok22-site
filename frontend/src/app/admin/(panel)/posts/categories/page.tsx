import { PostCategoryList } from "@/features/post/components/PostCategoryList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostCategoriesPage() {
  return (
    <AdminPage title="글 분류" description="공개된 글이 있는 분류만 이 순서대로 블로그에 보입니다.">
      <PostCategoryList />
    </AdminPage>
  );
}
