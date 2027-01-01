import heroStyles from "./Hero.module.scss";
import styles from "./HeroSkeleton.module.scss";

// 글이 도착할 때 화면이 밀리지 않게 소개와 같은 틀에 빈 줄을 둔다
export function HeroSkeleton() {
  return (
    <div className={heroStyles.hero} aria-hidden="true">
      <div className={heroStyles.portraitWindow}>
        <div className={heroStyles.portrait} />
      </div>
      <div className={heroStyles.text}>
        <div className={heroStyles.heading}>
          <p className={`${heroStyles.name} ${styles.line}`}>이름</p>
          <p className={`${heroStyles.role} ${styles.line}`}>Software Engineer</p>
        </div>
        <p className={heroStyles.introLine}>
          <span className={styles.line}>설계하고, 배포하고, 운영합니다.</span>
          <br />
          <span className={styles.line}>사용자 피드백으로 계속 고칩니다.</span>
        </p>
      </div>
    </div>
  );
}
