import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getBackground } from "../api/getBackground";
import { emptyQualification } from "../model/backgroundForm";
import { QualificationForm } from "./QualificationForm";

// id가 없으면 새 자격을 쓴다
export async function QualificationEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <QualificationForm initialValues={emptyQualification} />;

  const item = (await getBackground()).qualifications.find((qualification) => qualification.id === id);
  if (!item) notFound();
  const { name, description, issuer, date } = item;
  return <QualificationForm id={id} initialValues={{ name, description, issuer, date }} />;
}
