import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getAwards } from "../api/getAwards";
import { emptyAward } from "../model/awardForm";
import { AwardForm } from "./AwardForm";

// id가 없으면 새 항목을 쓴다
export async function AwardEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <AwardForm initialValues={emptyAward} />;

  for (const { year, items } of await getAwards()) {
    const item = items.find((award) => award.id === id);
    if (item) {
      const { title, description, source, date } = item;
      return <AwardForm id={id} initialValues={{ year, title, description, source, date }} />;
    }
  }
  notFound();
}
