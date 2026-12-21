"use client";

import { useEffect, useRef } from "react";

// 스크롤과 리사이즈는 초당 수십 번 발생하므로 프레임당 한 번만 callback을 실행한다
export function useScrollFrame(callback: () => void): void {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    let frame = 0;

    const run = () => {
      frame = 0;
      callbackRef.current();
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(run);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}
