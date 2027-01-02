"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import type { PostSummary } from "../model/types";
import { PostCardLink } from "./PostCardLink";
import styles from "./PostCarousel.module.scss";

// 스크롤 끝 판정의 소수 픽셀 오차
const SCROLL_END_TOLERANCE = 1;

// 섹션 머리말의 격자(WritingSection) 안에 놓인다. 버튼은 제목 줄 오른쪽 끝, 카드 줄은 그 아래 전체 폭이다
export function PostCarousel({ posts }: { posts: readonly PostSummary[] }) {
  const stripRef = useRef<HTMLUListElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const focusedControlRef = useRef<"previous" | "next" | null>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const updateEdges = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    setCanScrollBack(strip.scrollLeft > SCROLL_END_TOLERANCE);
    setCanScrollForward(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - SCROLL_END_TOLERANCE);
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [updateEdges]);

  // 포커스가 있는 버튼이 끝에서 비활성이 되면 키보드 사용자가 포커스를 잃으므로 반대쪽 버튼으로 옮긴다
  useEffect(() => {
    if (focusedControlRef.current === "next" && !canScrollForward && canScrollBack) previousRef.current?.focus();
    if (focusedControlRef.current === "previous" && !canScrollBack && canScrollForward) nextRef.current?.focus();
  }, [canScrollBack, canScrollForward]);

  // 비활성이 되어 생기는 blur는 무시하고, 다른 곳으로 옮긴 blur만 기억을 지운다
  const forgetFocusedControl = (event: FocusEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.disabled) focusedControlRef.current = null;
  };

  // 한 번에 보이는 폭만큼 넘긴다. 부드러운 이동은 CSS scroll-behavior가 정한다
  const scrollByPage = (direction: 1 | -1) => {
    const strip = stripRef.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth });
  };

  return (
    <>
      <div className={styles.controls} hidden={!canScrollBack && !canScrollForward}>
        <button
          type="button"
          ref={previousRef}
          className={styles.control}
          onFocus={() => (focusedControlRef.current = "previous")}
          onBlur={forgetFocusedControl}
          aria-label="이전 글 보기"
          disabled={!canScrollBack}
          onClick={() => scrollByPage(-1)}
        >
          <IconChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          ref={nextRef}
          className={styles.control}
          onFocus={() => (focusedControlRef.current = "next")}
          onBlur={forgetFocusedControl}
          aria-label="다음 글 보기"
          disabled={!canScrollForward}
          onClick={() => scrollByPage(1)}
        >
          <IconChevronRight aria-hidden="true" />
        </button>
      </div>
      <ul className={styles.strip} ref={stripRef} onScroll={updateEdges} data-part="postViewport">
        {posts.map((post) => (
          <li className={styles.item} key={post.id} data-part="postItem">
            <PostCardLink post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}
