import Link from "next/link";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getPosts } from "../api/getPosts";
import { PostCarousel } from "./PostCarousel";
import styles from "./WritingSection.module.scss";

export async function WritingSection() {
  const posts = await getPosts();
  const titleId = `${sectionIds.writing}-title`;

  return (
    <section className={styles.section} id={sectionIds.writing} aria-labelledby={titleId} data-part="writingSection">
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <h2 className={styles.title} id={titleId} data-part="writingTitle">
            Writing
          </h2>
          <Link className={styles.allPosts} href="/blog">
            전체 글 보기 <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <PostCarousel posts={posts} />
      </div>
    </section>
  );
}
