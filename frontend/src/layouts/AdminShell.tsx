"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useId, useState } from "react";
import { adminHomePath, type AdminNavigationItem } from "./adminNavigationItems";
import styles from "./AdminShell.module.scss";

interface AdminShellProps {
  items: readonly AdminNavigationItem[];
  onLogOut: () => Promise<void>;
  children: ReactNode;
}

export function AdminShell({ items, onLogOut, children }: AdminShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();

  const link = ({ href, label }: AdminNavigationItem) => (
    <li key={href}>
      <Link
        className={styles.item}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <div className={styles.shell}>
      <header className={styles.rail}>
        <div className={styles.brand}>
          <span>관리자</span>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            메뉴
          </button>
        </div>
        <nav id={menuId} className={isMenuOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu} aria-label="관리 메뉴">
          <ul>{link({ href: adminHomePath, label: "홈" })}</ul>
          <ul>{items.map(link)}</ul>
          <ul>
            <li>
              <a className={styles.item} href="/" target="_blank" rel="noopener">
                사이트 보기
              </a>
            </li>
            <li>
              <form action={onLogOut}>
                <button type="submit" className={styles.item}>
                  로그아웃
                </button>
              </form>
            </li>
          </ul>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
