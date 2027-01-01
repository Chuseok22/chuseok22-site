import Image from "next/image";
import type { ReactNode } from "react";
import type { ExternalLink } from "@/shared/lib/externalLink";
import type { Profile } from "../model/types";
import styles from "./Hero.module.scss";

// 사진은 CSS가 정한 초상 상자(4:5)를 채운다. 값은 next/image가 요구하는 원본 비율이다
const portraitIntrinsicWidth = 144;
const portraitIntrinsicHeight = 180;
// 초상 상자가 가장 클 때의 폭이다
const portraitSizes = "14rem";

const linkIcons: Record<ExternalLink["kind"], ReactNode> = {
  github: (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.icon}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${styles.icon} ${styles.iconStroke}`}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
};

export function Hero({ profile, links }: { profile: Profile; links: readonly ExternalLink[] }) {
  return (
    <div className={styles.hero} data-part="hero">
      <div className={styles.portraitWindow}>
        <div className={styles.portrait} data-part="portrait">
          {profile.avatarUrl ? (
            <Image
              className={styles.portraitImage}
              src={profile.avatarUrl}
              alt={`${profile.name} 프로필 사진`}
              width={portraitIntrinsicWidth}
              height={portraitIntrinsicHeight}
              sizes={portraitSizes}
              preload
            />
          ) : null}
        </div>
      </div>
      <div className={styles.text}>
        <div className={styles.heading}>
          <h1 className={styles.name} data-part="name">
            {profile.name}
          </h1>
          <p className={styles.role} data-part="role">
            {profile.role}
          </p>
        </div>
        <p className={styles.introLine} data-part="introLine">
          {profile.introLines[0]}
          <br />
          {profile.introLines[1]}
        </p>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.kind}>
              <a
                className={styles.link}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-part="heroLink"
              >
                {linkIcons[link.kind]}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
