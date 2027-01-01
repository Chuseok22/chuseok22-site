import { QualificationEditor } from "@/features/background/components/QualificationEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminQualificationEditPage({ params }: PageProps<"/admin/background/qualifications/[id]">) {
  return (
    <AdminPage title="자격 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <QualificationEditor id={id} />
      ))}
    </AdminPage>
  );
}
