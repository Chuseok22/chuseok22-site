import { PostCategoryEditor } from "@/features/post/components/PostCategoryEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostCategoryNewPage() {
  return (
    <AdminPage title="분류 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <PostCategoryEditor />
    </AdminPage>
  );
}
