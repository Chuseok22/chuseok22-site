import Link from "next/link";
import type { ExternalLink } from "@/shared/lib/externalLink";
import { sectionIds } from "@/shared/lib/sectionIds";
import { copyrightYear } from "./copyrightYear";
import styles from "./SiteFooter.module.scss";

interface SiteFooterProps {
  name: string;
  links: readonly ExternalLink[];
  // 바로 위가 타임라인의 해안선인 화면만 켠다
  isUnderShore?: boolean;
}

export function SiteFooter({ name, links, isUnderShore = false }: SiteFooterProps) {
  return (
    <footer className={isUnderShore ? `${styles.footer} ${styles.underShore}` : styles.footer} id={sectionIds.footer} data-part="footer">
      <div className={styles.inner} data-part="footerInner">
        <Link className={styles.logo} href="/" aria-label="chuseok22 홈">
          chuseok22.
        </Link>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.kind}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <small className={styles.copyright}>
          © {copyrightYear} {name}
        </small>
        {/* 브라우저는 #top을 문서의 맨 위로 본다 */}
        <a className={styles.top} href="#top">
          <span aria-hidden="true">↑</span> 맨 위로
        </a>
      </div>
    </footer>
  );
}
