"use client";

import { modals } from "@mantine/modals";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent } from "react";

// TypeScript의 DOM 타입에 아직 없는 Navigation API에서 쓰는 부분만 적는다
interface NavigateEvent extends Event {
  navigationType: "push" | "replace" | "reload" | "traverse";
  destination: { key: string };
}
interface Navigation extends EventTarget {
  traverseTo(key: string): void;
}

// 편집 화면은 한 번에 하나만 열리므로 탭마다 하나면 된다
let discardChanges: (() => void) | null = null;

// 저장하지 않은 입력이 있으면 버릴지 묻는다. 화면을 떠나는 버튼은 이동하기 전에 이 함수를 기다린다
export function confirmDiscard(): Promise<boolean> {
  if (!discardChanges) return Promise.resolve(true);

  return new Promise((resolve) => {
    modals.openConfirmModal({
      title: "저장하지 않은 변경이 있습니다",
      children: "이 화면을 떠나면 입력한 내용이 사라집니다.",
      labels: { confirm: "저장하지 않고 나가기", cancel: "계속 쓰기" },
      onConfirm: () => {
        discardChanges?.();
        discardChanges = null;
        resolve(true);
      },
      onClose: () => resolve(false),
    });
  });
}

// 링크, 뒤로 가기, 새로 고침과 탭 닫기에서 저장하지 않은 입력을 지킨다
export function useUnsavedChanges(isDirty: boolean, onDiscard: () => void): void {
  const router = useRouter();
  const discard = useEffectEvent(onDiscard);

  useEffect(() => {
    if (!isDirty) return;
    discardChanges = () => discard();

    const keepPage = (event: BeforeUnloadEvent) => {
      if (discardChanges) event.preventDefault();
    };

    const confirmLink = async (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (!link || opensElsewhere || link.target === "_blank" || link.origin !== location.origin) return;
      event.preventDefault();
      if (await confirmDiscard()) router.push(link.href);
    };

    // 이 API가 없는 브라우저에서는 뒤로 가기를 막을 수 없다
    const { navigation } = window as Window & { navigation?: Navigation };
    const confirmTraverse = async (event: Event) => {
      const { navigationType, destination, cancelable } = event as NavigateEvent;
      if (navigationType !== "traverse" || !cancelable || !discardChanges) return;
      event.preventDefault();
      if (await confirmDiscard()) navigation?.traverseTo(destination.key);
    };

    window.addEventListener("beforeunload", keepPage);
    window.addEventListener("click", confirmLink, { capture: true });
    navigation?.addEventListener("navigate", confirmTraverse);
    return () => {
      discardChanges = null;
      window.removeEventListener("beforeunload", keepPage);
      window.removeEventListener("click", confirmLink, { capture: true });
      navigation?.removeEventListener("navigate", confirmTraverse);
    };
  }, [isDirty, router]);
}
