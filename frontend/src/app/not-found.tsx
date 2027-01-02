import type { Metadata } from "next";
import { navigationItems } from "@/layouts/navigationItems";
import { NotFoundMessage } from "@/layouts/NotFoundMessage";
import { ReadingPage } from "@/layouts/ReadingPage";
import { SiteFooter } from "@/layouts/SiteFooter";
import { SiteHeader } from "@/layouts/SiteHeader";

export const metadata: Metadata = { title: "찾는 페이지가 없습니다" };

// 백엔드를 부르지 않아야 미리 만들어 두고 404 상태로 보낼 수 있다
export default function NotFoundPage() {
  return (
    <>
      <SiteHeader items={navigationItems} />
      <ReadingPage>
        <NotFoundMessage />
      </ReadingPage>
      <SiteFooter name="" links={[]} />
    </>
  );
}
