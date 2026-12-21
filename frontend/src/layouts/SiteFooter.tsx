import type { ExternalLink } from "@/shared/lib/externalLink";
import { sectionIds } from "@/shared/lib/sectionIds";
import { copyrightYear } from "./copyrightYear";
import styles from "./SiteFooter.module.scss";

export function SiteFooter({ name, links }: { name: string; links: readonly ExternalLink[] }) {
  return (
    <footer className={styles.footer} id={sectionIds.footer} data-part="footer">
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
