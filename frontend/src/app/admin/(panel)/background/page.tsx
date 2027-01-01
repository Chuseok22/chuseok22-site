import { BackgroundLists } from "@/features/background/components/BackgroundLists";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminBackgroundPage() {
  return (
    <AdminPage title="학력과 활동" description="공개 화면의 Education & Activities에 이 순서대로 보입니다.">
      <BackgroundLists />
    </AdminPage>
  );
}
