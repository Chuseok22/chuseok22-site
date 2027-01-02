"use client";

import { type RefObject, useCallback, useEffect, useState } from "react";

// 스크롤 끝 판정의 소수 픽셀 오차
const SCROLL_END_TOLERANCE = 1;

export interface PagedStrip {
  canScrollBack: boolean;
  canScrollForward: boolean;
  // 목록의 onScroll에 넘긴다
  updateEdges: () => void;
  scrollByPage: (direction: 1 | -1) => void;
}

// 옆으로 넘기는 목록. 한 번에 보이는 폭만큼 넘기고, 더 넘길 것이 있는지 알려 준다
export function usePagedStrip(stripRef: RefObject<HTMLElement | null>): PagedStrip {
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const updateEdges = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    setCanScrollBack(strip.scrollLeft > SCROLL_END_TOLERANCE);
    setCanScrollForward(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - SCROLL_END_TOLERANCE);
  }, [stripRef]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [stripRef, updateEdges]);

  // 부드러운 이동은 CSS scroll-behavior가 정한다
  const scrollByPage = (direction: 1 | -1) => {
    const strip = stripRef.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth });
  };

  return { canScrollBack, canScrollForward, updateEdges, scrollByPage };
}
