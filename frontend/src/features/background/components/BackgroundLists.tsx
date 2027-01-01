import { AdminSortableList } from "@/shared/components/AdminSortableList";
import { requireAdmin } from "@/shared/lib/adminSession";
import { deleteQualification, deleteRecordGroup, saveQualificationOrder, saveRecordGroupOrder } from "../api/actions";
import { getBackground } from "../api/getBackground";
import { qualificationAdminPath, recordGroupAdminPath } from "../model/backgroundForm";

export async function BackgroundLists() {
  await requireAdmin();
  const { groups, qualifications } = await getBackground();
  return (
    <>
      <AdminSortableList
        title="학력과 활동"
        items={groups.map(({ id, title, rows }) => ({
          id,
          title,
          summary: `${rows.length}개 · ${rows.map((row) => row.title).join(", ")}`,
        }))}
        basePath={recordGroupAdminPath}
        emptyMessage="아직 쓴 묶음이 없습니다. 학력이나 활동 묶음을 추가해 주세요."
        onSaveOrder={saveRecordGroupOrder}
        onDelete={deleteRecordGroup}
      />
      <AdminSortableList
        title="자격·어학"
        items={qualifications.map(({ id, name, issuer, date }) => ({ id, title: name, summary: `${issuer} · ${date}` }))}
        basePath={qualificationAdminPath}
        emptyMessage="아직 쓴 자격이 없습니다. 첫 자격을 추가해 주세요."
        onSaveOrder={saveQualificationOrder}
        onDelete={deleteQualification}
      />
    </>
  );
}
