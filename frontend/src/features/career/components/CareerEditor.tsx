import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getCareer } from "../api/getCareer";
import { emptyCareer, toCareerFormValues } from "../model/careerForm";
import { CareerForm } from "./CareerForm";

// id가 없으면 새 경력을 쓴다
export async function CareerEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <CareerForm initialValues={emptyCareer} />;

  const entry = (await getCareer()).find((career) => career.id === id);
  if (!entry) notFound();
  return <CareerForm id={id} initialValues={toCareerFormValues(entry)} />;
}
