import { Approach } from "@/features/approach/components/Approach";
import { AwardsSection } from "@/features/award/components/AwardsSection";
import { BackgroundSection } from "@/features/background/components/BackgroundSection";
import { CareerSection } from "@/features/career/components/CareerSection";
import { WritingSection } from "@/features/post/components/WritingSection";
import { getProfile } from "@/features/profile/api/getProfile";
import { Hero } from "@/features/profile/components/Hero";
import { toExternalLinks } from "@/features/profile/model/externalLinks";
import { ProjectsSection } from "@/features/project/components/ProjectsSection";
import { TimelineSection } from "@/features/timeline/components/TimelineSection";
import { IntroGrid } from "@/layouts/IntroGrid";
import { navigationItems } from "@/layouts/navigationItems";
import { SectionRuler } from "@/layouts/SectionRuler";
import { SiteFooter } from "@/layouts/SiteFooter";
import { SiteHeader } from "@/layouts/SiteHeader";

export default async function Home() {
  const profile = await getProfile();
  const links = toExternalLinks(profile);

  return (
    <>
      <SiteHeader items={navigationItems} />
      <SectionRuler items={navigationItems} />
      <main id="main">
        <IntroGrid hero={<Hero profile={profile} links={links} />} approach={<Approach />} />
        <ProjectsSection />
        <CareerSection />
        <BackgroundSection />
        <AwardsSection />
        <WritingSection />
        <TimelineSection />
      </main>
      <SiteFooter name={profile.name} links={links} />
    </>
  );
}
