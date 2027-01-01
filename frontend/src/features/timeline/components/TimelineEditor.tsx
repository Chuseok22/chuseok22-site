import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getTimeline } from "../api/getTimeline";
import { emptyTimelineItem } from "../model/timelineForm";
import { TimelineForm } from "./TimelineForm";

// id가 없으면 새 항목을 쓴다
export async function TimelineEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <TimelineForm initialValues={emptyTimelineItem} />;

  const item = (await getTimeline()).items.find((entry) => entry.id === id);
  if (!item) notFound();
  const { label, category, start, end, tier, periodLabel } = item;
  return <TimelineForm id={id} initialValues={{ label, category, start, end, tier, periodLabel }} />;
}
