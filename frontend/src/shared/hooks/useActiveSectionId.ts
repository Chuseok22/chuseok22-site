"use client";

import { useState } from "react";
import { getActiveSectionId } from "@/shared/lib/activeSection";
import { useScrollFrame } from "./useScrollFrame";

// 맨 아래 판정의 소수 픽셀 오차
const PAGE_BOTTOM_TOLERANCE = 2;
// 구간의 제목이 헤더 아래에 다 보일 때 바뀌도록 기준선을 헤더보다 조금 내린다
const ACTIVATION_LEAD = 24;

interface ActiveSectionOptions {
  // 첫 구간에 닿기 전에도 첫 구간을 가리킨다
  startsAtFirst?: boolean;
}

export function useActiveSectionId(ids: readonly string[], { startsAtFirst = false }: ActiveSectionOptions = {}): string | null {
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
    const reachedId = getActiveSectionId(sections, window.scrollY, headerOffset + ACTIVATION_LEAD, isAtPageBottom);
    const firstId = startsAtFirst ? (sections.at(0)?.id ?? null) : null;
    setActiveId(reachedId ?? firstId);
  });

  return activeId;
}
