import { ApproachList } from "@/features/approach/components/ApproachList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminApproachPage() {
  return (
    <AdminPage title="일하는 방식" description="첫 화면의 HOW I WORK에 이 순서대로 보입니다.">
      <ApproachList />
    </AdminPage>
  );
}
