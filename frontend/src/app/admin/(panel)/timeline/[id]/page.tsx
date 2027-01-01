import { TimelineEditor } from "@/features/timeline/components/TimelineEditor";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminTimelineEditPage({ params }: PageProps<"/admin/timeline/[id]">) {
  return (
    <AdminPage title="타임라인 수정" description="저장하면 공개 화면에 바로 보입니다.">
      {params.then(({ id }) => (
        <TimelineEditor id={id} />
      ))}
    </AdminPage>
  );
}
