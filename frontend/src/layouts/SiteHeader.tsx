"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useActiveSectionId } from "@/shared/hooks/useActiveSectionId";
import { useLateHashTarget } from "@/shared/hooks/useLateHashTarget";
import { useScrollFrame } from "@/shared/hooks/useScrollFrame";
import type { NavigationItem } from "./navigationItems";
import { getReadingProgress } from "./readingProgress";
import styles from "./SiteHeader.module.scss";

interface SiteHeaderProps {
  items?: readonly NavigationItem[];
  // 홈이 아닌 화면에서 지금 있는 메뉴. 홈은 스크롤 위치로 정한다
  currentId?: string;
  // 메뉴 대신 돌아갈 곳 하나만 둔다
  backLink?: { label: string; href: string };
}

const noItems: readonly NavigationItem[] = [];

export function SiteHeader({ items = noItems, currentId, backLink }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const sectionId = useActiveSectionId(items.map((item) => item.id), { startsAtFirst: true });
  const activeId = currentId ?? sectionId;
  useLateHashTarget();

  // lg 이상에서는 메뉴가 인라인으로 펼쳐지므로 모바일 패널의 열림 상태를 되돌린다
  useEffect(() => {
    const lgWidth = getComputedStyle(document.documentElement).getPropertyValue("--breakpoint-lg").trim();
    const query = window.matchMedia(`(min-width: ${lgWidth})`);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  // 진행 막대는 스크롤마다 바뀌므로 리렌더 없이 DOM만 갱신한다
  useScrollFrame(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = getReadingProgress(window.scrollY, maxScroll);
    if (progressRef.current) progressRef.current.style.setProperty("--progress", String(progress));
  });

  const closeMenuOnEscape = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    }
  };

  return (
    <>
      <a className={styles.skip} href="#main" data-part="skip">
        본문 바로가기
      </a>
      <header className={styles.mast} data-part="mast" onKeyDown={closeMenuOnEscape}>
        <div className={styles.inner}>
          <Link className={styles.logo} href="/" data-part="logo" aria-label="chuseok22 홈">
            <span data-part="signature">
              chuseok22<span className={styles.dot}>.</span>
            </span>
          </Link>
          {backLink ? (
            <Link className={styles.back} href={backLink.href}>
              <IconArrowLeft className={styles.backArrow} aria-hidden="true" />
              {backLink.label}
            </Link>
          ) : (
            <nav aria-label="주요 메뉴">
              <button
                ref={toggleRef}
                type="button"
                className={styles.toggle}
                data-part="menuToggle"
                aria-expanded={isMenuOpen}
                aria-controls={menuId}
                onClick={() => setIsMenuOpen((current) => !current)}
              >
                Menu
                <span aria-hidden="true">{isMenuOpen ? "−" : "+"}</span>
              </button>
              <ul
                id={menuId}
                className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}
                data-part="mainMenu"
              >
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      className={styles.link}
                      href={item.href}
                      data-part="navLink"
                      aria-current={item.id === activeId ? "true" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <div ref={progressRef} className={styles.progress} data-part="readingProgress" aria-hidden="true" />
      </header>
    </>
  );
}
