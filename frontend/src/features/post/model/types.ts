export type PostThumbnailTone = "navy" | "gray" | "lilac";

export interface PostCard {
  id: string;
  title: string;
  // 날짜가 확정되지 않은 글은 빈 문자열이다
  date: string;
  // 내부 경로(/blog/<slug>). 블로그 페이지는 이후 이슈에서 만든다
  href: string;
  thumbnail: { heading: string; detail: string; tone: PostThumbnailTone };
}
