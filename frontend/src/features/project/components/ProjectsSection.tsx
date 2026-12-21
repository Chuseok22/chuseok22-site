import { sectionIds } from "@/shared/lib/sectionIds";
import { getProjects } from "../api/getProjects";
import { ProjectCase } from "./ProjectCase";
import styles from "./ProjectsSection.module.scss";

export async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <section
      className={styles.section}
      id={sectionIds.work}
      aria-labelledby="work-title"
      data-part="teamSection"
    >
      <div className={styles.wrap}>
        <h2 className={styles.title} id="work-title" data-part="teamTitle">
          TEAM PROJECTS
        </h2>
        {projects.map((project) => (
          <ProjectCase key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
