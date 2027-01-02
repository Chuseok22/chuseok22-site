import Link from "next/link";
import { toPostPath } from "../model/postPath";
import type { PostSummary } from "../model/types";
import styles from "./PostCardLink.module.scss";
import { PostDate } from "./PostDate";
import { PostThumbnail } from "./PostThumbnail";

// 휴대폰은 화면 폭의 대부분, 넓은 화면은 세 장이 나란히 놓인다
const cardImageSizes = "(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 90vw";

export function PostCardLink({ post }: { post: PostSummary }) {
  return (
    <Link className={styles.card} href={toPostPath(post.slug)} data-part="postCard">
      <div className={styles.picture}>
        <PostThumbnail post={post} size="medium" imageSizes={cardImageSizes} />
      </div>
      <PostDate className={styles.date} publishedAt={post.publishedAt} />
      <h3 className={styles.title}>{post.title}</h3>
    </Link>
  );
}
