import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deleteCareer, saveCareerOrder } from "../api/actions";
import { getCareer } from "../api/getCareer";
import { careerAdminPath } from "../model/careerForm";

export async function CareerList() {
  await requireAdmin();
  const entries = await getCareer();
  return (
    <AdminSortableList
      title="경력"
      items={entries.map(({ id, organization, role, period }) => ({ id, title: organization, summary: `${role} · ${period}` }))}
      basePath={careerAdminPath}
      emptyMessage="아직 쓴 경력이 없습니다. 첫 경력을 추가해 주세요."
      onSaveOrder={saveCareerOrder}
      onDelete={deleteCareer}
    />
  );
}
