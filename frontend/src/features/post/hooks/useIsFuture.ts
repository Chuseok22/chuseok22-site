"use client";

import { useSyncExternalStore } from "react";
import { fromSeoulDateTime } from "../model/postForm";

const TICK_MS = 15_000;

function subscribe(onTick: () => void): () => void {
  const timer = setInterval(onTick, TICK_MS);
  return () => clearInterval(timer);
}

// 공개 시각이 아직 오지 않았는지. 화면을 열어 둔 채 시각이 지나면 따라 바뀐다
export function useIsFuture(seoulDateTime: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => seoulDateTime !== "" && Date.parse(fromSeoulDateTime(seoulDateTime)) > Date.now(),
    () => false,
  );
}
