import Link from "next/link";
import type { PostCard } from "../model/types";
import styles from "./PostCardLink.module.scss";

export function PostCardLink({ post }: { post: PostCard }) {
  const { thumbnail } = post;

  return (
    <Link className={styles.card} href={post.href} data-part="postCard">
      <div className={`${styles.thumbnail} ${styles[thumbnail.tone]}`} aria-hidden="true">
        <b className={styles.thumbnailHeading}>{thumbnail.heading}</b>
        {thumbnail.detail}
      </div>
      {post.date ? (
        <time className={styles.date} dateTime={post.date.replaceAll(".", "-")}>
          {post.date}
        </time>
      ) : (
        // 날짜가 없는 글도 줄 높이를 맞춘다
        <span className={styles.date} aria-hidden="true">
          &nbsp;
        </span>
      )}
      <h3 className={styles.title}>{post.title}</h3>
    </Link>
  );
}
