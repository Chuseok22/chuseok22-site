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
        <p className={styles.name}>{name}</p>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.kind}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <small className={styles.copyright}>© {copyrightYear}</small>
      </div>
    </footer>
  );
}
