import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getApproach } from "../api/getApproach";
import { emptyApproach } from "../model/approachForm";
import { ApproachForm } from "./ApproachForm";

// id가 없으면 새 항목을 쓴다
export async function ApproachEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <ApproachForm initialValues={emptyApproach} />;

  const item = (await getApproach()).find((approach) => approach.id === id);
  if (!item) notFound();
  return <ApproachForm id={id} initialValues={{ title: item.title, body: item.body }} />;
}
