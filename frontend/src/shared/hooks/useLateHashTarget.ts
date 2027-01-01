"use client";

import { useEffect } from "react";

// 이 시간이 지나면 내용이 모두 도착한 것으로 본다
const SETTLE_MS = 5_000;
// 브라우저가 맞춘 위치와 계산값의 오차
const ALIGNED_TOLERANCE = 2;
const userInputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

function findHashTarget(): HTMLElement | null {
  try {
    return document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  } catch {
    // 주소의 % 표기가 깨져 있으면 가리키는 곳이 없다
    return null;
  }
}

// 화면은 껍데기가 먼저, 내용이 나중에 도착한다. 주소의 #으로 들어오면 브라우저가 그 자리를 찾지 못하거나
// 위쪽 내용이 늘어나 밀려나므로, 사용자가 움직이기 전까지 그 자리를 지킨다
export function useLateHashTarget(): void {
  useEffect(() => {
    if (!window.location.hash) return;

    const headerOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const initialTop = findHashTarget()?.getBoundingClientRect().top;
    const isAligned = initialTop !== undefined && Math.abs(initialTop - headerOffset) <= ALIGNED_TOLERANCE;
    // 뒤로 가기로 되찾은 스크롤 위치는 건드리지 않는다
    if (window.scrollY > 0 && !isAligned) return;

    const observer = new ResizeObserver(() => findHashTarget()?.scrollIntoView({ behavior: "instant" }));
    const timer = setTimeout(stop, SETTLE_MS);
    function stop() {
      clearTimeout(timer);
      observer.disconnect();
      for (const input of userInputs) window.removeEventListener(input, stop);
    }
    observer.observe(document.body);
    for (const input of userInputs) window.addEventListener(input, stop, { passive: true });
    return stop;
  }, []);
}
