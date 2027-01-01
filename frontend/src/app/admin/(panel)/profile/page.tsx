import { ProfileEditor } from "@/features/profile/components/ProfileEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminProfilePage() {
  return (
    <AdminPage title="프로필">
      <ProfileEditor />
    </AdminPage>
  );
}
