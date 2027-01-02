import Link from "next/link";
import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getRecentPosts } from "../api/getPosts";
import { blogPath } from "../model/postPath";
import { PostCarousel } from "./PostCarousel";
import styles from "./BlogSection.module.scss";

async function RecentPosts() {
  const posts = await getRecentPosts();
  return posts.length > 0 ? <PostCarousel posts={posts} /> : <p className={styles.empty}>준비하고 있습니다.</p>;
}

export function BlogSection() {
  const titleId = `${sectionIds.blog}-title`;

  return (
    <section className={styles.section} id={sectionIds.blog} aria-labelledby={titleId} data-part="blogSection">
      <div className={styles.wrap}>
        <h2 className={styles.title} id={titleId} data-part="blogTitle">
          Blog
        </h2>
        <Link className={styles.allPosts} href={blogPath}>
          전체 글 보기 <span aria-hidden="true">→</span>
        </Link>
        <LoadBoundary>
          <Suspense fallback={<div className={styles.loading} aria-hidden="true" />}>
            <RecentPosts />
          </Suspense>
        </LoadBoundary>
      </div>
    </section>
  );
}
