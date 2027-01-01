import { PostEditor } from "@/features/post/components/PostEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostEditPage({ params }: PageProps<"/admin/posts/[id]">) {
  return (
    <AdminPage title="글 수정" description="쓰던 내용은 저장해야 남습니다.">
      {params.then(({ id }) => (
        <PostEditor id={id} />
      ))}
    </AdminPage>
  );
}
