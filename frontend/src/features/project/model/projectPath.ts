export const projectsPath = "/projects";

export function toProjectPath(slug: string): string {
  return `${projectsPath}/${slug}`;
}
