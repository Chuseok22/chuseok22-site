import { TimelineAdminList } from "@/features/timeline/components/TimelineAdminList";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminTimelinePage() {
  return (
    <AdminPage
      title="타임라인"
      description="늦게 시작한 것부터 자동으로 놓입니다. 시작하는 달이 같은 항목만 손잡이로 순서를 바꿀 수 있습니다."
    >
      <TimelineAdminList />
    </AdminPage>
  );
}
