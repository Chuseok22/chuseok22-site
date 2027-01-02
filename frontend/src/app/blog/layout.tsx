import { blogPath } from "@/features/post/model/postPath";
import { navigationItems } from "@/layouts/navigationItems";
import { ReadingPage } from "@/layouts/ReadingPage";
import { SiteHeader } from "@/layouts/SiteHeader";
import { sectionIds } from "@/shared/lib/sectionIds";
import { ProfileFooter } from "../ProfileFooter";

// 글을 읽는 동안에는 메뉴의 Blog가 홈의 구간이 아니라 전체 목록으로 간다
const blogItems = navigationItems.map((item) => (item.id === sectionIds.blog ? { ...item, href: blogPath } : item));

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <SiteHeader items={blogItems} currentId={sectionIds.blog} />
      <ReadingPage>{children}</ReadingPage>
      <ProfileFooter />
    </>
  );
}
