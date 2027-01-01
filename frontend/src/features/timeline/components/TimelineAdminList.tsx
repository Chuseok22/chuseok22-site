import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deleteTimelineItem, saveTimelineOrder } from "../api/actions";
import { getTimeline } from "../api/getTimeline";
import { sortByStartDescending } from "../model/sortByStartDescending";
import { timelineAdminPath } from "../model/timelineForm";
import { categoryNames } from "../model/types";
import { toDateString } from "../model/yearMonth";
import { TimelineAsOfForm } from "./TimelineAsOfForm";

export async function TimelineAdminList() {
  await requireAdmin();
  const { asOf, items } = await getTimeline();
  return (
    <>
      <TimelineAsOfForm initialAsOf={asOf} />
      <AdminSortableList
        title="항목"
        // 공개 화면이 시작하는 달로 먼저 정렬하므로 달이 같은 항목끼리만 순서를 바꾼다
        items={sortByStartDescending(items).map(({ id, label, category, start, periodLabel }) => ({
          id,
          title: label,
          summary: `${categoryNames[category]} · ${periodLabel}`,
          orderKey: toDateString(start),
        }))}
        basePath={timelineAdminPath}
        emptyMessage="아직 쓴 항목이 없습니다. 첫 항목을 추가해 주세요."
        onSaveOrder={saveTimelineOrder}
        onDelete={deleteTimelineItem}
      />
    </>
  );
}
