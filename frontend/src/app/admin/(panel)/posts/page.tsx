import { PostAdminList } from "@/features/post/components/PostAdminList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminPostsPage({ searchParams }: PageProps<"/admin/posts">) {
  return (
    <AdminPage title="글" description="블로그에 쓴 글입니다. 초안과 예약 글은 공개 화면에 보이지 않습니다.">
      {searchParams.then((params) => (
        <PostAdminList searchParams={params} />
      ))}
    </AdminPage>
  );
}
