import { CareerList } from "@/features/career/components/CareerList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminCareerPage() {
  return (
    <AdminPage title="경력" description="공개 화면의 Experience에 이 순서대로 보입니다.">
      <CareerList />
    </AdminPage>
  );
}
