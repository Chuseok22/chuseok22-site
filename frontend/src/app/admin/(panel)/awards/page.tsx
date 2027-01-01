import { AwardList } from "@/features/award/components/AwardList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminAwardPage() {
  return (
    <AdminPage title="수상" description="공개 화면의 Awards에 이 순서대로 보입니다. 같은 연도는 한 묶음으로 모입니다.">
      <AwardList />
    </AdminPage>
  );
}
