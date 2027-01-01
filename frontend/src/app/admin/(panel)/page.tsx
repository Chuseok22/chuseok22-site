import { getApproach } from "@/features/approach/api/getApproach";
import { getApproachStatus } from "@/features/approach/model/approachForm";
import { getAwards } from "@/features/award/api/getAwards";
import { getAwardStatus } from "@/features/award/model/awardForm";
import { getBackground } from "@/features/background/api/getBackground";
import { getBackgroundStatus } from "@/features/background/model/backgroundForm";
import { getCareer } from "@/features/career/api/getCareer";
import { getCareerStatus } from "@/features/career/model/careerForm";
import { getAdminPosts } from "@/features/post/api/getAdminPosts";
import { getPostStatus } from "@/features/post/model/postForm";
import { getProfile } from "@/features/profile/api/getProfile";
import { toExternalLinks } from "@/features/profile/model/externalLinks";
import { getProfileStatus } from "@/features/profile/model/profileForm";
import { getProjects } from "@/features/project/api/getProjects";
import { getProjectStatus } from "@/features/project/model/projectForm";
import { getTimeline } from "@/features/timeline/api/getTimeline";
import { getTimelineStatus } from "@/features/timeline/model/timelineForm";
import { adminAreas } from "@/layouts/adminAreas";
import { AdminOverview } from "@/layouts/AdminOverview";
import { AdminPage } from "@/layouts/AdminPage";
import { requireAdmin } from "@/shared/lib/adminSession";

// 초안은 최근 것부터 이만큼만 살핀다. 백엔드가 한 번에 주는 최대 개수다
const draftCheckSize = 50;

async function Overview() {
  await requireAdmin();
  const [profile, approach, projects, career, background, awards, timeline, drafts, publishedPosts, allPosts] = await Promise.all([
    getProfile(),
    getApproach(),
    getProjects(),
    getCareer(),
    getBackground(),
    getAwards(),
    getTimeline(),
    getAdminPosts({ status: "draft" }, draftCheckSize),
    getAdminPosts({ status: "published" }, 1),
    getAdminPosts({}, 1),
  ]);
  return (
    <AdminOverview
      areas={[
        { ...adminAreas.profile, ...getProfileStatus(profile) },
        { ...adminAreas.approach, ...getApproachStatus(approach) },
        { ...adminAreas.projects, ...getProjectStatus(projects) },
        { ...adminAreas.career, ...getCareerStatus(career) },
        { ...adminAreas.background, ...getBackgroundStatus(background) },
        { ...adminAreas.awards, ...getAwardStatus(awards) },
        { ...adminAreas.posts, ...getPostStatus(drafts.items, allPosts.totalItems, publishedPosts.totalItems) },
        { ...adminAreas.timeline, ...getTimelineStatus(timeline) },
      ]}
      links={[{ label: "공개 사이트", href: "/" }, ...(profile ? toExternalLinks(profile) : [])]}
    />
  );
}

export default function AdminHomePage() {
  return (
    <AdminPage title="홈" description="사이트가 얼마나 채워졌는지 보고, 비어 있는 곳으로 바로 갑니다.">
      <Overview />
    </AdminPage>
  );
}
