import { blogNavigationId, headerItems } from "@/layouts/navigationItems";
import { ReadingPage } from "@/layouts/ReadingPage";
import { SiteHeader } from "@/layouts/SiteHeader";
import { ProfileFooter } from "../ProfileFooter";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <SiteHeader items={headerItems} currentId={blogNavigationId} />
      <ReadingPage>{children}</ReadingPage>
      <ProfileFooter />
    </>
  );
}
