import type { StoredImage } from "@/shared/lib/storedImage";

export type PostThumbnailTone = "navy" | "gray" | "lilac";

// 대표 이미지 대신 글자로 그리는 썸네일
export interface PostThumbnail {
  heading: string;
  detail: string;
  tone: PostThumbnailTone;
}

// 크기를 함께 받아 이미지가 도착하기 전에 자리를 잡는다
export interface PostImage extends StoredImage {
  width: number;
  height: number;
}

export interface PostCategorySummary {
  id: string;
  name: string;
  slug: string;
}

export interface PostCategory extends PostCategorySummary {
  postCount: number;
}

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

export interface PostPage {
  items: readonly PostSummary[];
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
