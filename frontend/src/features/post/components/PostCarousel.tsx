"use client";

import { useRef } from "react";
import { PageControls } from "@/shared/components/PageControls";
import { usePagedStrip } from "@/shared/hooks/usePagedStrip";
import type { PostSummary } from "../model/types";
import { PostCardLink } from "./PostCardLink";
import styles from "./PostCarousel.module.scss";

// 섹션 머리말의 격자(BlogSection) 안에 놓인다. 버튼은 제목 줄 오른쪽 끝, 카드 줄은 그 아래 전체 폭이다
export function PostCarousel({ posts }: { posts: readonly PostSummary[] }) {
  const stripRef = useRef<HTMLUListElement>(null);
  const strip = usePagedStrip(stripRef);

  return (
    <>
      <PageControls strip={strip} previousLabel="이전 글 보기" nextLabel="다음 글 보기" className={styles.controls} />
      <ul className={styles.strip} ref={stripRef} onScroll={strip.updateEdges} data-part="postViewport">
        {posts.map((post) => (
          <li className={styles.item} key={post.id} data-part="postItem">
            <PostCardLink post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}
