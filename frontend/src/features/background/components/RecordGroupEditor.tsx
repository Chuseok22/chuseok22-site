import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getBackground } from "../api/getBackground";
import { emptyRecordGroup, toRecordGroupFormValues } from "../model/backgroundForm";
import { RecordGroupForm } from "./RecordGroupForm";

// id가 없으면 새 묶음을 쓴다
export async function RecordGroupEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <RecordGroupForm initialValues={emptyRecordGroup} />;

  const group = (await getBackground()).groups.find((item) => item.id === id);
  if (!group) notFound();
  return <RecordGroupForm id={id} initialValues={toRecordGroupFormValues(group)} />;
}
