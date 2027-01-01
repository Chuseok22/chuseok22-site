import { AwardEditor } from "@/features/award/components/AwardEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminAwardEditPage({ params }: PageProps<"/admin/awards/[id]">) {
  return (
    <AdminPage title="수상 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <AwardEditor id={id} />
      ))}
    </AdminPage>
  );
}
