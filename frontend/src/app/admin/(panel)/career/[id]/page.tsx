import { CareerEditor } from "@/features/career/components/CareerEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminCareerEditPage({ params }: PageProps<"/admin/career/[id]">) {
  return (
    <AdminPage title="경력 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <CareerEditor id={id} />
      ))}
    </AdminPage>
  );
}
