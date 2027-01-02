import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { siteName, siteUrl } from "@/shared/lib/site";
import "@/styles/global.scss";

// 가변 폰트라 weight를 생략하면 650, 750 같은 중간 굵기를 쓸 수 있다.
// 한글 조각은 구글 CSS의 unicode-range로 함께 내려받아 셀프 호스팅한다
const notoSansKorean = Noto_Sans_KR({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: siteName };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // 관리자 화면의 Mantine은 이 속성이 있어야 첫 화면부터 밝은 색을 쓴다. 공개 화면은 읽지 않는다
    // data-scroll-behavior는 화면을 옮길 때 부드러운 스크롤을 잠시 꺼서 새 화면이 맨 위에서 시작하게 한다
    <html lang="ko" className={notoSansKorean.variable} data-mantine-color-scheme="light" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
