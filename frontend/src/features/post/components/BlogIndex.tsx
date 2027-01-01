import Link from "next/link";
import { getPostCategories } from "../api/getPostCategories";
import { getPosts } from "../api/getPosts";
import { groupByYear } from "../model/postDate";
import { isFiltered, parsePostFilter, toBlogPath, type PostFilter, type SearchParams } from "../model/postFilter";
import { blogPath } from "../model/postPath";
import type { PostCategory } from "../model/types";
import styles from "./BlogIndex.module.scss";
import { LeadPost } from "./LeadPost";
import { PostFilterBar } from "./PostFilterBar";
import { PostPagination } from "./PostPagination";
import { PostRow } from "./PostRow";

const PAGE_SIZE = 10;

function FilterSummary({ filter, categories, totalItems }: { filter: PostFilter; categories: readonly PostCategory[]; totalItems: number }) {
  const { category, tag, keyword } = filter;
  const conditions = [
    category && `분류 ‘${categories.find(({ slug }) => slug === category)?.name ?? category}’`,
    tag && `태그 ‘${tag}’`,
    keyword && `검색어 ‘${keyword}’`,
  ].filter(Boolean);

  return (
    <p className={styles.summary} role="status">
      <span>
        {conditions.join(", ")}에 맞는 글 {totalItems}개
      </span>
      <Link className={styles.clear} href={blogPath} scroll={false}>
        조건 지우기
      </Link>
    </p>
  );
}

function EmptyList({ filter, totalPages }: { filter: PostFilter; totalPages: number }) {
  if (totalPages > 0) {
    return (
      <p className={styles.empty}>
        이 쪽에는 글이 없습니다. <Link href={toBlogPath({ ...filter, page: 1 })}>첫 쪽으로 가기</Link>
      </p>
    );
  }
  return (
    <p className={styles.empty}>
      {isFiltered(filter) ? "맞는 글이 없습니다. 검색어를 줄이거나 다른 분류를 골라 보세요." : "준비하고 있습니다."}
    </p>
  );
}

export async function BlogIndex({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filter = parsePostFilter(await searchParams);
  const [{ items, totalItems, totalPages }, categories] = await Promise.all([getPosts(filter, PAGE_SIZE), getPostCategories()]);
  const hasLead = !isFiltered(filter) && filter.page === 1 && items.length > 0;
  const posts = hasLead ? items.slice(1) : items;

  return (
    <>
      {hasLead ? <LeadPost post={items[0]} /> : null}
      <div className={styles.list} data-part="postList">
        <PostFilterBar filter={filter} categories={categories} />
        {isFiltered(filter) ? <FilterSummary filter={filter} categories={categories} totalItems={totalItems} /> : null}
        {items.length === 0 ? <EmptyList filter={filter} totalPages={totalPages} /> : null}
        {groupByYear(posts).map(({ year, posts: yearPosts }) => (
          <section key={year} className={styles.year} aria-labelledby={`year-${year}`}>
            <h2 className={styles.yearTitle} id={`year-${year}`}>
              {year}
            </h2>
            <div>
              {yearPosts.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </div>
          </section>
        ))}
        <PostPagination filter={filter} totalPages={totalPages} />
      </div>
    </>
  );
}

export function BlogIndexSkeleton() {
  return (
    <div className={styles.skeleton} role="status">
      <span className={styles.hiddenText}>글을 불러오고 있습니다.</span>
      <div className={styles.skeletonPicture} />
      <div className={styles.skeletonLine} />
      <div className={styles.skeletonLine} />
      <div className={styles.skeletonLine} />
    </div>
  );
}
