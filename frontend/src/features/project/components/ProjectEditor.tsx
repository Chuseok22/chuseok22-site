import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getProjects } from "../api/getProjects";
import { emptyProject, toProjectFormValues } from "../model/projectForm";
import { ProjectForm } from "./ProjectForm";

// id가 없으면 새 프로젝트를 쓴다
export async function ProjectEditor({ id }: { id?: string }) {
  await requireAdmin();
  if (!id) return <ProjectForm initialValues={emptyProject} />;

  const project = (await getProjects()).find((item) => item.id === id);
  if (!project) notFound();
  return <ProjectForm id={id} initialValues={toProjectFormValues(project)} />;
}
