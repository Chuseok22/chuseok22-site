import { PostCategoryEditor } from "@/features/post/components/PostCategoryEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostCategoryEditPage({ params }: PageProps<"/admin/posts/categories/[id]">) {
  return (
    <AdminPage title="분류 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <PostCategoryEditor id={id} />
      ))}
    </AdminPage>
  );
}
