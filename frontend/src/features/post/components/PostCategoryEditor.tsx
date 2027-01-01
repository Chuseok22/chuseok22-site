import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getAdminPostCategories } from "../api/getAdminPosts";
import { toCategoryFormValues } from "../model/postForm";
import { PostCategoryForm } from "./PostCategoryForm";

// id가 없으면 새 분류를 쓴다
export async function PostCategoryEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <PostCategoryForm initialValues={{ name: "", slug: "" }} />;

  const category = (await getAdminPostCategories()).find((item) => item.id === id);
  if (!category) notFound();
  return <PostCategoryForm id={id} initialValues={toCategoryFormValues(category)} />;
}
