"use client";

import { useEffect } from "react";

// 이 시간이 지나면 내용이 모두 도착한 것으로 본다
const SETTLE_MS = 5_000;
// 브라우저가 맞춘 위치와 계산값의 오차
const ALIGNED_TOLERANCE = 2;
const userInputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

function findHashTarget(): HTMLElement | null {
  try {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    // 떠난 화면도 문서에 숨은 채로 남아 있다
    return target?.getClientRects().length ? target : null;
  } catch {
    // 주소의 % 표기가 깨져 있으면 가리키는 곳이 없다
    return null;
  }
}

function isAtHashTarget(): boolean {
  const top = findHashTarget()?.getBoundingClientRect().top;
  const headerOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return top !== undefined && Math.abs(top - headerOffset) <= ALIGNED_TOLERANCE;
}

// 주소의 #이 지금 보는 자리와 맞게 지킨다
export function useHashTarget(): void {
  useEffect(() => {
    let isHolding = false;

    // 브라우저는 #이 있는 기록으로 뒤로 가면 떠날 때의 위치 대신 #의 자리로 간다.
    // 그 자리를 벗어나면 주소에서 #을 지워, 돌아올 때 보던 자리를 되찾게 한다
    const dropLeftHash = () => {
      if (isHolding || !findHashTarget() || isAtHashTarget()) return;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    // Next의 Link가 아닌 일반 #링크로 생긴 기록에는 라우터의 상태가 없어, 그 기록으로 뒤로 가면 주소만 바뀐다.
    // 주소를 그대로 다시 쓰면 라우터가 상태를 채운다
    const registerHashEntry = () => {
      if (window.history.state === null) window.history.replaceState(null, "", window.location.href);
    };
    window.addEventListener("scrollend", dropLeftHash);
    window.addEventListener("hashchange", registerHashEntry);

    const stopHolding = holdHashTarget(() => {
      isHolding = false;
    });
    isHolding = stopHolding !== null;
    return () => {
      window.removeEventListener("scrollend", dropLeftHash);
      window.removeEventListener("hashchange", registerHashEntry);
      stopHolding?.();
    };
  }, []);
}

// 화면은 껍데기가 먼저, 내용이 나중에 도착한다. 주소의 #으로 들어오면 브라우저가 그 자리를 찾지 못하거나
// 위쪽 내용이 늘어나 밀려나므로, 사용자가 움직이기 전까지 그 자리를 지킨다
function holdHashTarget(onStop: () => void): (() => void) | null {
  if (!window.location.hash) return null;
  // 새로 고침으로 되찾은 스크롤 위치는 건드리지 않는다
  if (window.scrollY > 0 && !isAtHashTarget()) return null;

  const observer = new ResizeObserver(() => findHashTarget()?.scrollIntoView({ behavior: "instant" }));
  const timer = setTimeout(stop, SETTLE_MS);
  function stop() {
    clearTimeout(timer);
    observer.disconnect();
    for (const input of userInputs) window.removeEventListener(input, stop);
    onStop();
  }
  observer.observe(document.body);
  for (const input of userInputs) window.addEventListener(input, stop, { passive: true });
  return stop;
}
