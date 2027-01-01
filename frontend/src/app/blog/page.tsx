import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogIndex, BlogIndexSkeleton } from "@/features/post/components/BlogIndex";
import { isFiltered, parsePostFilter, toBlogPath } from "@/features/post/model/postFilter";
import { rssPath } from "@/features/post/model/postPath";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { blogDescription, siteName } from "@/shared/lib/site";
import styles from "./page.module.scss";

export async function generateMetadata({ searchParams }: PageProps<"/blog">): Promise<Metadata> {
  const filter = parsePostFilter(await searchParams);
  const title = `블로그 — ${siteName}`;
  return {
    title,
    description: blogDescription,
    alternates: { canonical: toBlogPath(filter), types: { "application/rss+xml": rssPath } },
    openGraph: { type: "website", title, description: blogDescription, url: toBlogPath(filter), siteName, locale: "ko_KR" },
    // 조건마다 생기는 목록은 검색 결과에 올리지 않고 그 안의 글만 따라가게 한다
    robots: isFiltered(filter) ? { index: false, follow: true } : undefined,
  };
}

export default function BlogPage({ searchParams }: PageProps<"/blog">) {
  return (
    <>
      <h1 className={styles.title} data-part="blogTitle">
        Blog
      </h1>
      <LoadBoundary>
        <Suspense fallback={<BlogIndexSkeleton />}>
          <BlogIndex searchParams={searchParams} />
        </Suspense>
      </LoadBoundary>
    </>
  );
}
