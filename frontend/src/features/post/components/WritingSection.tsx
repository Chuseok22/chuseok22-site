import Link from "next/link";
import { Suspense } from "react";
import { LoadBoundary } from "@/shared/components/LoadBoundary";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getRecentPosts } from "../api/getPosts";
import { blogPath } from "../model/postPath";
import { PostCarousel } from "./PostCarousel";
import styles from "./WritingSection.module.scss";

async function RecentPosts() {
  const posts = await getRecentPosts();
  return posts.length > 0 ? <PostCarousel posts={posts} /> : <p className={styles.empty}>준비하고 있습니다.</p>;
}

export function WritingSection() {
  const titleId = `${sectionIds.writing}-title`;

  return (
    <section className={styles.section} id={sectionIds.writing} aria-labelledby={titleId} data-part="writingSection">
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <h2 className={styles.title} id={titleId} data-part="writingTitle">
            Writing
          </h2>
          <Link className={styles.allPosts} href={blogPath}>
            전체 글 보기 <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <LoadBoundary>
          <Suspense fallback={<div className={styles.loading} aria-hidden="true" />}>
            <RecentPosts />
          </Suspense>
        </LoadBoundary>
      </div>
    </section>
  );
}
