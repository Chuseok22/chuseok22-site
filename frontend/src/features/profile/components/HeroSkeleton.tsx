import heroStyles from "./Hero.module.scss";
import styles from "./HeroSkeleton.module.scss";

// 글이 도착할 때 화면이 밀리지 않게 소개와 같은 틀에 빈 줄을 둔다
export function HeroSkeleton() {
  return (
    <div className={heroStyles.hero} aria-hidden="true">
      <div className={heroStyles.columns}>
        <div className={heroStyles.portrait} />
        <div className={heroStyles.text}>
          <div>
            <p className={`${heroStyles.role} ${styles.line}`}>Software Engineer</p>
            <p className={`${heroStyles.name} ${styles.line}`}>이름</p>
          </div>
          <p className={heroStyles.introLine}>
            <span className={styles.line}>설계하고, 배포하고, 운영합니다.</span>
            <br />
            <span className={styles.line}>사용자 피드백으로 계속 고칩니다.</span>
          </p>
        </div>
        <p className={heroStyles.links}>
          <span className={`${heroStyles.link} ${styles.line}`}>GitHub</span>
          <span className={`${heroStyles.link} ${styles.line}`}>LinkedIn</span>
        </p>
      </div>
    </div>
  );
}
