import { AwardEditor } from "@/features/award/components/AwardEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminAwardNewPage() {
  return (
    <AdminPage title="수상 추가" description="저장하면 같은 연도 묶음의 맨 뒤에 붙습니다.">
      <AwardEditor />
    </AdminPage>
  );
}
