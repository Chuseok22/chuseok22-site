import { notFound } from "next/navigation";
import { renderMarkdown } from "@/shared/components/renderMarkdown";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getProjects } from "../api/getProjects";
import { emptyProject, toProjectFormValues } from "../model/projectForm";
import { ProjectForm } from "./ProjectForm";

// id가 없으면 새 프로젝트를 쓴다
export async function ProjectEditor({ id }: { id?: string }) {
  await requireAdmin();
  const project = id ? (await getProjects()).find((item) => item.id === id) : null;
  if (id && !project) notFound();
  const contentImages = project?.contentImages ?? [];
  // 첫 미리보기를 여기서 그려 두면 본문의 스타일도 이 화면과 함께 내려간다
  const { body } = await renderMarkdown(project?.content ?? "", contentImages, "sections");

  return (
    <ProjectForm
      id={id}
      initialValues={project ? toProjectFormValues(project) : emptyProject}
      contentImages={contentImages}
      initialStory={body}
    />
  );
}
