import { RecordGroupEditor } from "@/features/background/components/RecordGroupEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminRecordGroupEditPage({ params }: PageProps<"/admin/background/groups/[id]">) {
  return (
    <AdminPage title="학력과 활동 묶음 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <RecordGroupEditor id={id} />
      ))}
    </AdminPage>
  );
}
