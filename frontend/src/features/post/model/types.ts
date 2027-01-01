import type { SizedImage } from "@/shared/lib/storedImage";

export type PostThumbnailTone = "navy" | "gray" | "lilac";

// 대표 이미지 대신 글자로 그리는 썸네일
export interface PostThumbnail {
  heading: string;
  detail: string;
  tone: PostThumbnailTone;
}

export type PostImage = SizedImage;

export interface PostCategorySummary {
  id: string;
  name: string;
  slug: string;
}

export interface PostCategory extends PostCategorySummary {
  postCount: number;
}

export type PostStatus = "draft" | "scheduled" | "published";

// 공개된 글만 다룬다. 공개 API는 초안과 예약 글을 주지 않는다
export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: PostCategorySummary;
  tags: readonly string[];
  // ISO 8601
  publishedAt: string;
  updatedAt: string;
  coverImage: PostImage | null;
  thumbnail: PostThumbnail | null;
}

export interface Post extends PostSummary {
  // 마크다운 원문
  content: string;
  // 본문이 media:<storedFileId>로 가리키는 이미지
  contentImages: readonly PostImage[];
}

// 관리자 API는 초안과 예약 글도 준다
interface AdminPostFields {
  status: PostStatus;
  // 공개한 적도 날짜를 정한 적도 없는 초안은 null이다
  publishedAt: string | null;
}
export type AdminPostSummary = Omit<PostSummary, "publishedAt"> & AdminPostFields;
export type AdminPost = Omit<Post, "publishedAt"> & AdminPostFields;

export interface PostPage<Item = PostSummary> {
  items: readonly Item[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

// 본문 제목 하나. 목차가 쓴다
export interface PostHeading {
  id: string;
  text: string;
  level: 2 | 3;
}
