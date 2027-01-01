import type { Metadata } from "next";
import { Suspense } from "react";
import { getPost } from "@/features/post/api/getPost";
import { PostArticle, PostArticleSkeleton } from "@/features/post/components/PostArticle";
import { rssPath, toPostPath } from "@/features/post/model/postPath";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { siteName } from "@/shared/lib/site";

// 글을 가져오지 못하면 루트의 기본 제목을 쓴다. 안내는 본문이 맡는다
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug).catch(() => null);
  if (!post) return {};
  const { title, summary, coverImage, tags, publishedAt, updatedAt } = post;
  const path = toPostPath(post.slug);
  const images = coverImage ? [{ url: coverImage.url, width: coverImage.width, height: coverImage.height }] : undefined;
  return {
    title: `${title} — ${siteName}`,
    description: summary,
    alternates: { canonical: path, types: { "application/rss+xml": rssPath } },
    openGraph: {
      type: "article",
      title,
      description: summary,
      url: path,
      siteName,
      locale: "ko_KR",
      publishedTime: publishedAt,
      modifiedTime: updatedAt,
      tags: [...tags],
      images,
    },
    twitter: { card: coverImage ? "summary_large_image" : "summary" },
  };
}

async function RequestedPost({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  return <PostArticle slug={(await params).slug} />;
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <LoadBoundary>
      <Suspense fallback={<PostArticleSkeleton />}>
        <RequestedPost params={params} />
      </Suspense>
    </LoadBoundary>
  );
}
