import { RecordGroupEditor } from "@/features/background/components/RecordGroupEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminRecordGroupNewPage() {
  return (
    <AdminPage title="학력과 활동 묶음 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <RecordGroupEditor />
    </AdminPage>
  );
}
