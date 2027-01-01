import { CareerEditor } from "@/features/career/components/CareerEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminCareerNewPage() {
  return (
    <AdminPage title="경력 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <CareerEditor />
    </AdminPage>
  );
}
