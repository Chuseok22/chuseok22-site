import { type ReactNode, Suspense } from "react";
import { logOut } from "@/features/auth/api/actions";
import { adminAreas } from "@/layouts/adminAreas";
import { AdminShell } from "@/layouts/AdminShell";

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    // 항목 id가 들어간 주소는 요청이 와야 알 수 있어, 현재 위치를 보여 주는 틀도 그때 그린다
    <Suspense>
      <AdminShell areas={Object.values(adminAreas)} onLogOut={logOut}>
        {children}
      </AdminShell>
    </Suspense>
  );
}
