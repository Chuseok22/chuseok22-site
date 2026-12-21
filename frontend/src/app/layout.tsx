import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { getProfile } from "@/features/profile/api/getProfile";
import "@/styles/global.scss";

// 가변 폰트라 weight를 생략하면 650, 750 같은 중간 굵기를 쓸 수 있다.
// 한글 조각은 구글 CSS의 unicode-range로 함께 내려받아 셀프 호스팅한다
const notoSansKorean = Noto_Sans_KR({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-kr",
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return { title: `${profile.name} (${profile.englishName}) — ${profile.role}` };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={notoSansKorean.variable}>
      <body>{children}</body>
    </html>
  );
}
