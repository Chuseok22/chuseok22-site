import { ProjectList } from "@/features/project/components/ProjectList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminProjectsPage() {
  return (
    <AdminPage title="프로젝트" description="공개 화면의 TEAM PROJECTS에 이 순서대로 보입니다.">
      <ProjectList />
    </AdminPage>
  );
}
