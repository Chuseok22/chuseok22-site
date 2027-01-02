import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { renderMarkdown } from "@/shared/components/renderMarkdown";
import { toInlineJson } from "@/shared/lib/markup";
import { siteName, siteUrl, toAbsoluteUrl } from "@/shared/lib/site";
import { getPost } from "../api/getPost";
import { getPosts } from "../api/getPosts";
import { toBlogPath } from "../model/postFilter";
import { toPostPath } from "../model/postPath";
import { getReadingMinutes } from "../model/readingMinutes";
import type { Post } from "../model/types";
import styles from "./PostArticle.module.scss";
import { PostCardLink } from "./PostCardLink";
import { FoldedContents, PostContents } from "./PostContents";
import { PostDate } from "./PostDate";
import { PostThumbnail } from "./PostThumbnail";

const RELATED_COUNT = 3;

function toStructuredData(post: Post) {
  const author = { "@type": "Person", name: siteName, url: siteUrl };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author,
    publisher: author,
    mainEntityOfPage: toAbsoluteUrl(toPostPath(post.slug)),
    image: post.coverImage ? toAbsoluteUrl(post.coverImage.url) : undefined,
    articleSection: post.category.name,
    keywords: post.tags,
    inLanguage: "ko",
  };
}

// 이전 글과 다음 글을 주는 API가 없어 같은 분류의 최근 글을 잇는다
async function RelatedPosts({ post }: { post: Post }) {
  const { items } = await getPosts({ category: post.category.slug }, RELATED_COUNT + 1);
  const related = items.filter(({ id }) => id !== post.id).slice(0, RELATED_COUNT);
  if (related.length === 0) return null;

  return (
    <section className={styles.related} aria-labelledby="related-title" data-part="relatedPosts">
      <h2 className={styles.relatedTitle} id="related-title">
        <Link href={toBlogPath({ category: post.category.slug })}>{post.category.name}</Link>의 다른 글
      </h2>
      <ul className={styles.relatedList}>
        {related.map((item) => (
          <li key={item.id}>
            <PostCardLink post={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function PostArticle({ slug }: { slug: string }) {
  const post = await getPost(slug);
  if (!post) notFound();
  const { body, headings } = await renderMarkdown(post.content, post.contentImages, "article");

  return (
    <>
      <article data-part="postArticle">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toInlineJson(toStructuredData(post)) }} />
        <header className={styles.header}>
          <h1 className={styles.title} data-part="postTitle">
            {post.title}
          </h1>
          <p className={styles.summary}>{post.summary}</p>
          <p className={styles.meta}>
            <PostDate publishedAt={post.publishedAt} />
            <Link href={toBlogPath({ category: post.category.slug })}>{post.category.name}</Link>
            <span>읽는 데 {getReadingMinutes(post.content)}분</span>
          </p>
          {post.tags.length > 0 ? (
            <ul className={styles.tags} aria-label="태그">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link className={styles.tag} href={toBlogPath({ tag })} prefetch={false}>
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </header>
        <div className={styles.columns}>
          <div className={styles.main}>
            {post.coverImage ? (
              <div className={styles.cover}>
                <PostThumbnail post={post} size="large" imageSizes="(min-width: 48rem) 44rem, 90vw" preload />
              </div>
            ) : null}
            {headings.length > 0 ? <FoldedContents headings={headings} /> : null}
            {body}
          </div>
          {headings.length > 0 ? <PostContents headings={headings} /> : null}
        </div>
      </article>
      {/* 다른 글을 가져오지 못해도 본문은 읽을 수 있어야 한다 */}
      <LoadBoundary fallback={<></>}>
        <Suspense>
          <RelatedPosts post={post} />
        </Suspense>
      </LoadBoundary>
    </>
  );
}

export function PostArticleSkeleton() {
  return (
    <div className={styles.skeleton} role="status">
      <span className={styles.hiddenText}>글을 불러오고 있습니다.</span>
      <div className={styles.skeletonTitle} />
      <div className={styles.skeletonLine} />
      <div className={styles.skeletonBody} />
    </div>
  );
}
