import Image from "next/image";
import { toProjectImages } from "../model/projectView";
import type { Project } from "../model/types";
import styles from "./ProjectTile.module.scss";

// 그림 칸이 가장 클 때의 폭이다
const imageSizes = "10rem";

// 목록의 대표 그림. 그림이 있는 첫 캡처를 쓰고, 없으면 이름을 크게 쓴다. 이름이 옆에 있어 낭독기에는 읽히지 않는다
export function ProjectTile({ project }: { project: Pick<Project, "title" | "englishName" | "slides"> }) {
  const [image] = toProjectImages(project.slides);
  if (image) {
    const shape = image.height > image.width ? styles.tall : styles.wide;
    return (
      <div className={styles.tile}>
        <Image className={shape} src={image.url} alt="" width={image.width} height={image.height} sizes={imageSizes} />
      </div>
    );
  }

  const name = project.englishName || project.title;
  return (
    <div className={`${styles.tile} ${styles.lettered}`} aria-hidden="true">
      <span className={styles.initial}>{name.slice(0, 1)}</span>
      <span className={styles.name}>{name}</span>
    </div>
  );
}
