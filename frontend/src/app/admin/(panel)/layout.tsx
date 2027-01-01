import type { ReactNode } from "react";
import { logOut } from "@/features/auth/api/actions";
import { adminNavigationItems } from "@/layouts/adminNavigationItems";
import { AdminShell } from "@/layouts/AdminShell";

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <AdminShell items={adminNavigationItems} onLogOut={logOut}>
      {children}
    </AdminShell>
  );
}
