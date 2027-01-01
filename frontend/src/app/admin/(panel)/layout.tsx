import type { ReactNode } from "react";
import { logOut } from "@/features/auth/api/actions";
import { adminAreas } from "@/layouts/adminAreas";
import { AdminShell } from "@/layouts/AdminShell";

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <AdminShell areas={Object.values(adminAreas)} onLogOut={logOut}>
      {children}
    </AdminShell>
  );
}
