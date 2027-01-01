import Image from "next/image";
import type { PostSummary } from "../model/types";
import styles from "./PostThumbnail.module.scss";

interface PostThumbnailProps {
  post: Pick<PostSummary, "coverImage" | "thumbnail"> & { category: Pick<PostSummary["category"], "name"> };
  // 글자 썸네일의 글자 크기. 그림이 놓이는 폭에 맞춰 고른다
  size: "small" | "medium" | "large";
  // next/image의 sizes
  imageSizes: string;
  preload?: boolean;
}

// 대표 이미지, 글자 썸네일, 분류 이름 차례로 있는 것을 쓴다. 제목이 옆에 있으므로 낭독기에는 읽히지 않는다
export function PostThumbnail({ post, size, imageSizes, preload }: PostThumbnailProps) {
  const { coverImage, category } = post;

  if (coverImage) {
    return (
      <div className={styles.thumbnail} data-part="postThumbnail">
        <Image className={styles.image} src={coverImage.url} alt="" fill sizes={imageSizes} preload={preload} />
      </div>
    );
  }

  const thumbnail = post.thumbnail ?? { heading: category.name, detail: "", tone: "gray" };
  return (
    <div
      className={`${styles.thumbnail} ${styles.lettered} ${styles[thumbnail.tone]} ${styles[size]}`}
      aria-hidden="true"
      data-part="postThumbnail"
    >
      <b className={styles.heading}>{thumbnail.heading}</b>
      {thumbnail.detail}
    </div>
  );
}
