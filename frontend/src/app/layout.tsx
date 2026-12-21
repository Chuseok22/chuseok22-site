import type { Metadata } from "next";
import "@/styles/global.scss";

export const metadata: Metadata = {
  title: "chuseok22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
