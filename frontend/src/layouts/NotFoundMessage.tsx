import Link from "next/link";
import styles from "./NotFoundMessage.module.scss";

export function NotFoundMessage() {
  return (
    <>
      <h1 className={styles.title}>찾는 페이지가 없습니다</h1>
      <p>주소가 바뀌었거나 공개하지 않은 글일 수 있습니다.</p>
      <ul className={styles.links}>
        <li>
          <Link href="/blog">전체 글 보기</Link>
        </li>
        <li>
          <Link href="/">홈으로 가기</Link>
        </li>
      </ul>
    </>
  );
}
