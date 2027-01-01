import { PostEditor } from "@/features/post/components/PostEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostNewPage() {
  return (
    <AdminPage title="글쓰기" description="초안으로 저장하면 공개 화면에 보이지 않습니다.">
      <PostEditor />
    </AdminPage>
  );
}
