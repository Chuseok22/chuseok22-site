import { ReadingPage } from "@/layouts/ReadingPage";
import { SiteHeader } from "@/layouts/SiteHeader";
import { sectionIds } from "@/shared/lib/sectionIds";
import { ProfileFooter } from "../ProfileFooter";

const backLink = { label: "프로젝트 목록", href: `/#${sectionIds.projects}` };

export default function ProjectLayout({ children }: LayoutProps<"/projects">) {
  return (
    <>
      <SiteHeader backLink={backLink} />
      <ReadingPage>{children}</ReadingPage>
      <ProfileFooter />
    </>
  );
}
