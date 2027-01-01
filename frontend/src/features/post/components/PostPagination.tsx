import Link from "next/link";
import { toBlogPath, type PostFilter } from "../model/postFilter";
import styles from "./PostPagination.module.scss";

export function PostPagination({ filter, totalPages }: { filter: PostFilter; totalPages: number }) {
  const { page } = filter;
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="글 목록 페이지">
      {page > 1 ? (
        <Link className={styles.step} href={toBlogPath({ ...filter, page: page - 1 })} rel="prev">
          이전
        </Link>
      ) : null}
      <p className={styles.position}>
        {totalPages}쪽 중 {page}쪽
      </p>
      {page < totalPages ? (
        <Link className={styles.step} href={toBlogPath({ ...filter, page: page + 1 })} rel="next">
          다음
        </Link>
      ) : null}
    </nav>
  );
}
