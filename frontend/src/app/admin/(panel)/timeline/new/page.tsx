import { TimelineEditor } from "@/features/timeline/components/TimelineEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminTimelineNewPage() {
  return (
    <AdminPage title="타임라인 추가" description="시작하는 달에 맞는 자리에 놓입니다.">
      <TimelineEditor />
    </AdminPage>
  );
}
