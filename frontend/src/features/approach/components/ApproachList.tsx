import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { toPlainText } from "@/shared/lib/richText";
import { deleteApproach, saveApproachOrder } from "../api/actions";
import { getApproach } from "../api/getApproach";
import { approachAdminPath } from "../model/approachForm";

export async function ApproachList() {
  await requireAdmin();
  const items = await getApproach();
  return (
    <AdminSortableList
      title="항목"
      items={items.map(({ id, title, body }) => ({ id, title, summary: toPlainText(body) }))}
      basePath={approachAdminPath}
      emptyMessage="아직 쓴 항목이 없습니다. 첫 항목을 추가해 주세요."
      onSaveOrder={saveApproachOrder}
      onDelete={deleteApproach}
    />
  );
}
