"use client";

import { useState } from "react";
import { getActiveSectionId } from "@/shared/lib/activeSection";
import { useScrollFrame } from "./useScrollFrame";

// 맨 아래 판정의 소수 픽셀 오차
const PAGE_BOTTOM_TOLERANCE = 2;

export function useActiveSectionId(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useScrollFrame(() => {
    const sections = ids
      .flatMap((id) => {
        const element = document.getElementById(id);
        return element ? [{ id, top: element.getBoundingClientRect().top + window.scrollY }] : [];
      })
      .sort((a, b) => a.top - b.top);
    // 헤더 높이는 매번 계산값에서 읽는다. 폭에 따라 달라질 수 있다
    const headerOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const isAtPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - PAGE_BOTTOM_TOLERANCE;
    setActiveId(getActiveSectionId(sections, window.scrollY, headerOffset, isAtPageBottom));
  });

  return activeId;
}
