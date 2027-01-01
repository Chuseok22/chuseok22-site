import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deleteProject, saveProjectOrder } from "../api/actions";
import { getProjects } from "../api/getProjects";
import { projectAdminPath } from "../model/projectForm";

export async function ProjectList() {
  await requireAdmin();
  const projects = await getProjects();
  return (
    <AdminSortableList
      title="프로젝트"
      items={projects.map(({ id, title, kicker }) => ({ id, title, summary: kicker }))}
      basePath={projectAdminPath}
      emptyMessage="아직 쓴 프로젝트가 없습니다. 첫 프로젝트를 추가해 주세요."
      onSaveOrder={saveProjectOrder}
      onDelete={deleteProject}
    />
  );
}
