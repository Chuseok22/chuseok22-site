import { ProfileEditor } from "@/features/profile/components/ProfileEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminProfilePage() {
  return (
    <AdminPage title="프로필" description="첫 화면의 소개와 아래쪽 링크에 쓰입니다.">
      <ProfileEditor />
    </AdminPage>
  );
}
