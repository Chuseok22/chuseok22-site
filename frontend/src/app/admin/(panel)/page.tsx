import { getProfile } from "@/features/profile/api/getProfile";
import { findMissingProfileParts } from "@/features/profile/model/profileForm";
import { AdminPage } from "@/layouts/AdminPage";
import { AdminTodoList } from "@/layouts/AdminTodoList";
import { requireAdmin } from "@/shared/lib/adminSession";

async function MissingParts() {
  await requireAdmin();
  const profileParts = findMissingProfileParts(await getProfile());
  return <AdminTodoList items={profileParts.map((message) => ({ href: "/admin/profile", label: "프로필", message }))} />;
}

export default function AdminHomePage() {
  return (
    <AdminPage title="채울 것">
      <MissingParts />
    </AdminPage>
  );
}
