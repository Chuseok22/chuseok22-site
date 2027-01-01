import type { PostSummary } from "./types";

const seoulDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });

// 서버의 시간대와 상관없이 한국 날짜로 보여 준다. 결과는 2026-11-28 모양이다
export function toPostDate(publishedAt: string): string {
  return seoulDate.format(new Date(publishedAt));
}

export interface PostYear {
  year: string;
  posts: readonly PostSummary[];
}

// 최신순으로 온 글을 해마다 묶는다. 순서는 바꾸지 않는다
export function groupByYear(posts: readonly PostSummary[]): readonly PostYear[] {
  const postsByYear = Map.groupBy(posts, (post) => toPostDate(post.publishedAt).slice(0, 4));
  return Array.from(postsByYear, ([year, yearPosts]) => ({ year, posts: yearPosts }));
}
