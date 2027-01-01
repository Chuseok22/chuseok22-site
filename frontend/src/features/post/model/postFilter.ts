import { blogPath } from "./postPath";

// 백엔드가 받는 상한과 같다
export const FILTER_MAX_LENGTH = 100;
const PAGE_MAX = 10_000;

// 글 목록의 조건. 주소의 쿼리가 원천이라 공유하거나 뒤로 가도 그대로다
export interface PostFilter {
  category: string;
  tag: string;
  keyword: string;
  page: number;
}

export type SearchParams = Readonly<Record<string, string | string[] | undefined>>;

function readText(value: string | string[] | undefined): string {
  const text = Array.isArray(value) ? value[0] : value;
  // 백엔드는 널 문자가 든 조건을 거절한다
  return (text ?? "").replaceAll("\0", "").trim().slice(0, FILTER_MAX_LENGTH);
}

// 주소는 누구나 고칠 수 있으므로 잘못된 값은 오류 대신 기본값으로 읽는다
export function parsePostFilter(searchParams: SearchParams): PostFilter {
  const page = readText(searchParams.page);
  return {
    category: readText(searchParams.category),
    tag: readText(searchParams.tag),
    keyword: readText(searchParams.keyword),
    page: /^\d+$/.test(page) ? Math.min(Math.max(Number(page), 1), PAGE_MAX) : 1,
  };
}

export function isFiltered({ category, tag, keyword }: PostFilter): boolean {
  return Boolean(category || tag || keyword);
}

// 기본값은 빼서 같은 목록의 주소가 하나가 되게 한다
export function toFilterQuery({ category, tag, keyword, page }: Partial<PostFilter>): string {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (tag) query.set("tag", tag);
  if (keyword) query.set("keyword", keyword);
  if (page && page > 1) query.set("page", String(page));
  return query.toString();
}

export function toBlogPath(filter: Partial<PostFilter>): string {
  const query = toFilterQuery(filter);
  return query ? `${blogPath}?${query}` : blogPath;
}
