import { ApproachEditor } from "@/features/approach/components/ApproachEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminApproachEditPage({ params }: PageProps<"/admin/approach/[id]">) {
  return (
    <AdminPage title="일하는 방식 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <ApproachEditor id={id} />
      ))}
    </AdminPage>
  );
}
