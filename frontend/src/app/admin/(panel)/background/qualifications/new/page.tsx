import { QualificationEditor } from "@/features/background/components/QualificationEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminQualificationNewPage() {
  return (
    <AdminPage title="자격 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <QualificationEditor />
    </AdminPage>
  );
}
