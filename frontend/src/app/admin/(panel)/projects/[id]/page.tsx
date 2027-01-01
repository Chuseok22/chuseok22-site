import { ProjectEditor } from "@/features/project/components/ProjectEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminProjectEditPage({ params }: PageProps<"/admin/projects/[id]">) {
  return (
    <AdminPage title="프로젝트 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <ProjectEditor id={id} />
      ))}
    </AdminPage>
  );
}
