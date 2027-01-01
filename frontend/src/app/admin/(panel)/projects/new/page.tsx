import { ProjectEditor } from "@/features/project/components/ProjectEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminProjectNewPage() {
  return (
    <AdminPage title="프로젝트 추가" description="저장하면 목록의 맨 뒤에 붙습니다.">
      <ProjectEditor />
    </AdminPage>
  );
}
