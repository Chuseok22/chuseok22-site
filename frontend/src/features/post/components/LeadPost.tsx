import Link from "next/link";
import { toPostPath } from "../model/postPath";
import type { PostSummary } from "../model/types";
import styles from "./LeadPost.module.scss";
import { PostDate } from "./PostDate";
import { PostThumbnail } from "./PostThumbnail";

// 가장 최근 글 하나를 크게 보여 준다
export function LeadPost({ post }: { post: PostSummary }) {
  return (
    <article className={styles.lead} data-part="leadPost">
      <div className={styles.picture}>
        <PostThumbnail post={post} size="large" imageSizes="(min-width: 48rem) 40rem, 90vw" preload />
      </div>
      <div className={styles.text}>
        <p className={styles.meta}>
          <PostDate publishedAt={post.publishedAt} />
          <span>{post.category.name}</span>
        </p>
        <h2 className={styles.title}>
          <Link className={styles.link} href={toPostPath(post.slug)}>
            {post.title}
          </Link>
        </h2>
        <p className={styles.summary}>{post.summary}</p>
      </div>
    </article>
  );
}
