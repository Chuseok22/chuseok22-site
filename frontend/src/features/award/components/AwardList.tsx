import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deleteAward, saveAwardOrder } from "../api/actions";
import { getAwards } from "../api/getAwards";
import { awardAdminPath } from "../model/awardForm";

export async function AwardList() {
  await requireAdmin();
  const years = await getAwards();
  return (
    <AdminSortableList
      title="수상"
      items={years.flatMap(({ year, items }) =>
        items.map(({ id, title, source, date }) => ({ id, title, summary: `${date} · ${source}`, group: year })),
      )}
      basePath={awardAdminPath}
      emptyMessage="아직 쓴 수상이 없습니다. 첫 수상을 추가해 주세요."
      onSaveOrder={saveAwardOrder}
      onDelete={deleteAward}
    />
  );
}
