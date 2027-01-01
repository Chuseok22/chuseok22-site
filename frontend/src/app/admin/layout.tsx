import type { Metadata } from "next";
// layer 파일은 global.scss보다 우선순위가 낮아, 공개 화면으로 새더라도 모양을 바꾸지 않는다
import "@mantine/core/styles.layer.css";
import "@mantine/dates/styles.layer.css";
import "@mantine/dropzone/styles.layer.css";
import "@mantine/notifications/styles.layer.css";
import "@mantine/tiptap/styles.layer.css";
import { AdminProvider } from "@/layouts/AdminProvider";

export const metadata: Metadata = { title: "관리자", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminProvider>{children}</AdminProvider>;
}
