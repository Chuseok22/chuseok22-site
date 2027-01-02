"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { type FocusEvent, useEffect, useRef } from "react";
import type { PagedStrip } from "../hooks/usePagedStrip";
import styles from "./PageControls.module.scss";

interface PageControlsProps {
  strip: PagedStrip;
  previousLabel: string;
  nextLabel: string;
  className?: string;
}

// usePagedStrip의 목록을 넘기는 버튼 두 개. 넘길 것이 없으면 숨는다
export function PageControls({ strip, previousLabel, nextLabel, className = "" }: PageControlsProps) {
  const { canScrollBack, canScrollForward, scrollByPage } = strip;
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const focusedControlRef = useRef<"previous" | "next" | null>(null);

  // 포커스가 있는 버튼이 끝에서 비활성이 되면 키보드 사용자가 포커스를 잃으므로 반대쪽 버튼으로 옮긴다
  useEffect(() => {
    if (focusedControlRef.current === "next" && !canScrollForward && canScrollBack) previousRef.current?.focus();
    if (focusedControlRef.current === "previous" && !canScrollBack && canScrollForward) nextRef.current?.focus();
  }, [canScrollBack, canScrollForward]);

  // 비활성이 되어 생기는 blur는 무시하고, 다른 곳으로 옮긴 blur만 기억을 지운다
  const forgetFocusedControl = (event: FocusEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.disabled) focusedControlRef.current = null;
  };

  return (
    <div className={`${styles.controls} ${className}`} hidden={!canScrollBack && !canScrollForward}>
      <button
        type="button"
        ref={previousRef}
        className={styles.control}
        onFocus={() => (focusedControlRef.current = "previous")}
        onBlur={forgetFocusedControl}
        aria-label={previousLabel}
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
        aria-label={nextLabel}
        disabled={!canScrollForward}
        onClick={() => scrollByPage(1)}
      >
        <IconChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}
