import { Rich } from "@/shared/components/Rich";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getApproach } from "../api/getApproach";
import styles from "./Approach.module.scss";

export async function Approach() {
  const items = await getApproach();

  return (
    <section
      className={styles.approach}
      id={sectionIds.approach}
      aria-labelledby="approach-title"
      data-part="approach"
    >
      <h2 className={styles.title} id="approach-title" data-part="approachTitle">
        HOW I WORK
      </h2>
      {items.map((item) => (
        <div className={styles.item} key={item.title}>
          <h3 className={styles.itemTitle} data-part="approachH3">
            {item.title}
          </h3>
          <p className={styles.itemBody} data-part="approachP">
            <Rich value={item.body} />
          </p>
        </div>
      ))}
      <small className={styles.draft}>※ 초안입니다</small>
    </section>
  );
}
