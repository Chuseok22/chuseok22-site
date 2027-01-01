import Link from "next/link";
import { toBlogPath } from "../model/postFilter";
import { toPostPath } from "../model/postPath";
import type { PostSummary } from "../model/types";
import { PostDate } from "./PostDate";
import styles from "./PostRow.module.scss";
import { PostThumbnail } from "./PostThumbnail";

export function PostRow({ post }: { post: PostSummary }) {
  return (
    <article className={styles.row} data-part="postRow">
      <div className={styles.text}>
        <p className={styles.meta}>
          {/* 해는 묶음의 제목이 보여 준다 */}
          <PostDate publishedAt={post.publishedAt} withYear={false} />
          <span>{post.category.name}</span>
        </p>
        <h3 className={styles.title}>
          <Link className={styles.link} href={toPostPath(post.slug)}>
            {post.title}
          </Link>
        </h3>
        <p className={styles.summary}>{post.summary}</p>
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
      </div>
      <div className={styles.picture}>
        <PostThumbnail post={post} size="small" imageSizes="12rem" />
      </div>
    </article>
  );
}
