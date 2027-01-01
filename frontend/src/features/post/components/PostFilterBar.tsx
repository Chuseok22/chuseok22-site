import Form from "next/form";
import Link from "next/link";
import { Button } from "@/shared/components/Button";
import { FILTER_MAX_LENGTH, toBlogPath, type PostFilter } from "../model/postFilter";
import { blogPath } from "../model/postPath";
import type { PostCategory } from "../model/types";
import styles from "./PostFilterBar.module.scss";

// 링크와 GET 폼만 쓴다. 화면의 스크립트가 아직 준비되지 않았어도 누르면 동작한다
export function PostFilterBar({ filter, categories }: { filter: PostFilter; categories: readonly PostCategory[] }) {
  const { category, tag, keyword } = filter;
  const choices = [{ name: "전체", slug: "", postCount: undefined }, ...categories];

  return (
    <div className={styles.bar} data-part="postFilter">
      <nav aria-label="글 분류">
        <ul className={styles.categories}>
          {choices.map(({ name, slug, postCount }) => (
            <li key={slug}>
              <Link
                className={styles.category}
                href={toBlogPath({ category: slug, tag, keyword })}
                aria-current={slug === category ? "true" : undefined}
                scroll={false}
              >
                {name}
                {postCount === undefined ? null : <span className={styles.count}>{postCount}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* 분류를 바꾸거나 조건을 지우면 입력칸도 새 조건으로 다시 그린다 */}
      <Form className={styles.search} action={blogPath} role="search" key={keyword} scroll={false}>
        {category ? <input type="hidden" name="category" value={category} /> : null}
        {tag ? <input type="hidden" name="tag" value={tag} /> : null}
        <input
          className={styles.keyword}
          type="search"
          name="keyword"
          defaultValue={keyword}
          maxLength={FILTER_MAX_LENGTH}
          placeholder="제목, 요약, 태그"
          aria-label="글 검색어"
        />
        <Button type="submit">검색</Button>
      </Form>
    </div>
  );
}
