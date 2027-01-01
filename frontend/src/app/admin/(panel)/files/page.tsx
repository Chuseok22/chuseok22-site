import { UnusedFiles } from "@/features/storedfile/components/UnusedFiles";
import { AdminPage } from "@/layouts/AdminPage";

export default function AdminFilesPage() {
  return (
    <AdminPage title="쓰지 않는 파일" description="올렸지만 어디에도 연결하지 않은 파일입니다. 편집 중에 올리고 아직 저장하지 않은 이미지도 나옵니다.">
      <UnusedFiles />
    </AdminPage>
  );
}
