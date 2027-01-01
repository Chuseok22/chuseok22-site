import { ApproachEditor } from "@/features/approach/components/ApproachEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminApproachNewPage() {
  return (
    <AdminPage title="일하는 방식 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <ApproachEditor />
    </AdminPage>
  );
}
