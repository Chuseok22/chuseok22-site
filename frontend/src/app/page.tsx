import type { Metadata } from "next";
import { Approach } from "@/features/approach/components/Approach";
import { AwardsSection } from "@/features/award/components/AwardsSection";
import { BackgroundSection } from "@/features/background/components/BackgroundSection";
import { CareerSection } from "@/features/career/components/CareerSection";
import { BlogSection } from "@/features/post/components/BlogSection";
import { getProfile } from "@/features/profile/api/getProfile";
import { IntroSection } from "@/features/profile/components/IntroSection";
import { ProjectsSection } from "@/features/project/components/ProjectsSection";
import { TimelineSection } from "@/features/timeline/components/TimelineSection";
import { navigationItems } from "@/layouts/navigationItems";
import { SectionRuler } from "@/layouts/SectionRuler";
import { SiteHeader } from "@/layouts/SiteHeader";
import { ProfileFooter } from "./ProfileFooter";

// 프로필을 가져오지 못하면 루트의 기본 제목을 쓴다. 오류 안내는 본문이 맡는다
export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile().catch(() => null);
  if (!profile) return {};
  return { title: `${profile.name} (${profile.englishName}) — ${profile.role}`, description: profile.introLines.join(" ") };
}

export default function Home() {
  return (
    <>
      <SiteHeader items={navigationItems} />
      <SectionRuler items={navigationItems} />
      <main id="main">
        <IntroSection />
        <ProjectsSection />
        <CareerSection />
        <Approach />
        <BackgroundSection />
        <AwardsSection />
        <BlogSection />
        <TimelineSection />
      </main>
      <ProfileFooter isUnderShore />
    </>
  );
}
