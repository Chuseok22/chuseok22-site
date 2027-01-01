import type { Metadata } from "next";
import { Suspense } from "react";
import { Approach, ApproachSkeleton } from "@/features/approach/components/Approach";
import { AwardsSection } from "@/features/award/components/AwardsSection";
import { BackgroundSection } from "@/features/background/components/BackgroundSection";
import { CareerSection } from "@/features/career/components/CareerSection";
import { WritingSection } from "@/features/post/components/WritingSection";
import { getProfile } from "@/features/profile/api/getProfile";
import { HeroSkeleton } from "@/features/profile/components/HeroSkeleton";
import { ProfileHero } from "@/features/profile/components/ProfileHero";
import { toExternalLinks } from "@/features/profile/model/externalLinks";
import { ProjectsSection } from "@/features/project/components/ProjectsSection";
import { TimelineSection } from "@/features/timeline/components/TimelineSection";
import { IntroGrid } from "@/layouts/IntroGrid";
import { navigationItems } from "@/layouts/navigationItems";
import { SectionRuler } from "@/layouts/SectionRuler";
import { SiteFooter } from "@/layouts/SiteFooter";
import { SiteHeader } from "@/layouts/SiteHeader";
import { LoadBoundary } from "@/shared/components/LoadBoundary";

// 프로필을 가져오지 못하면 루트의 기본 제목을 쓴다. 오류 안내는 본문이 맡는다
export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile().catch(() => null);
  if (!profile) return {};
  return { title: `${profile.name} (${profile.englishName}) — ${profile.role}`, description: profile.introLines.join(" ") };
}

async function ProfileFooter() {
  const profile = await getProfile();
  return <SiteFooter name={profile?.name ?? ""} links={profile ? toExternalLinks(profile) : []} />;
}

export default function Home() {
  const emptyFooter = <SiteFooter name="" links={[]} />;
  const hero = (
    <LoadBoundary>
      <Suspense fallback={<HeroSkeleton />}>
        <ProfileHero />
      </Suspense>
    </LoadBoundary>
  );

  const approach = (
    <LoadBoundary>
      <Suspense fallback={<ApproachSkeleton />}>
        <Approach />
      </Suspense>
    </LoadBoundary>
  );

  return (
    <>
      <SiteHeader items={navigationItems} />
      <SectionRuler items={navigationItems} />
      <main id="main">
        <IntroGrid hero={hero} approach={approach} />
        <ProjectsSection />
        <CareerSection />
        <BackgroundSection />
        <AwardsSection />
        <WritingSection />
        <TimelineSection />
      </main>
      <LoadBoundary fallback={emptyFooter}>
        <Suspense fallback={emptyFooter}>
          <ProfileFooter />
        </Suspense>
      </LoadBoundary>
    </>
  );
}
