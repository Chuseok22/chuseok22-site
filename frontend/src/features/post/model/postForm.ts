import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { StoredImage } from "@/shared/lib/storedImage";
import type { AdminPost, AdminPostSummary, PostCategory, PostStatus, PostThumbnailTone } from "./types";

export interface PostFormValues {
  title: string;
  slug: string;
  summary: string;
  content: string;
  categoryId: string;
  tags: string[];
  // 한국 시각의 2026-11-28T09:00 모양. 정하지 않았으면 빈 문자열이다
  publishedAt: string;
  coverImage: StoredImage | null;
  // 제목을 비우면 글자 썸네일을 쓰지 않는다
  thumbnail: { heading: string; detail: string; tone: PostThumbnailTone };
}

export const postAdminPath = "/admin/posts";
export const newPostLinkId = "new-post";
export const postCategoryAdminPath = `${postAdminPath}/categories`;

export const emptyPost: PostFormValues = {
  title: "",
  slug: "",
  summary: "",
  content: "",
  categoryId: "",
  tags: [],
  publishedAt: "",
  coverImage: null,
  thumbnail: { heading: "", detail: "", tone: "navy" },
};

// 백엔드 검증과 같은 길이다
export const postMaxLength = { title: 200, slug: 100, summary: 300, tag: 50, tagCount: 20, heading: 50, detail: 200, categoryName: 50 };

// 입력 칸의 pattern에 쓴다. 백엔드의 SlugPattern과 같다
export const slugPattern = "[a-z0-9]+(-[a-z0-9]+)*";
export const slugHint = "영문 소문자, 숫자, 하이픈(-)만 쓸 수 있습니다";

export const statusLabels: Record<PostStatus, string> = { draft: "초안", scheduled: "예약", published: "공개" };

const seoulDateTime = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul", dateStyle: "short", timeStyle: "short" });

// 2026-11-28T09:00 모양의 한국 시각으로 바꾼다
export function toSeoulDateTime(iso: string): string {
  return seoulDateTime.format(new Date(iso)).replace(" ", "T");
}

export function fromSeoulDateTime(value: string): string {
  return `${value}:00+09:00`;
}

export function toPostFormValues(post: AdminPost): PostFormValues {
  return {
    title: post.title,
    slug: post.slug,
    summary: post.summary,
    content: post.content,
    categoryId: post.category.id,
    tags: [...post.tags],
    publishedAt: post.publishedAt ? toSeoulDateTime(post.publishedAt) : "",
    coverImage: post.coverImage,
    thumbnail: post.thumbnail ?? emptyPost.thumbnail,
  };
}

// 입력 칸은 분까지만 다룬다. 고치지 않은 시각을 보내면 초가 잘리므로, 보내지 않고 서버가 가진 값을 지키게 한다
export function toPostRequest(values: PostFormValues, savedPublishedAt: string, published: boolean) {
  const { coverImage, thumbnail, publishedAt, ...fields } = values;
  const hasNewTime = publishedAt !== "" && publishedAt !== savedPublishedAt;
  return {
    ...fields,
    published,
    publishedAt: hasNewTime ? fromSeoulDateTime(publishedAt) : null,
    coverImageId: coverImage?.storedFileId ?? null,
    thumbnail: thumbnail.heading.trim() ? thumbnail : null,
  };
}

export type PostRequest = ReturnType<typeof toPostRequest>;

// 제목의 영문과 숫자로 주소를 제안한다. 영문 낱말이 없으면 뜻 모를 주소가 되므로 제안하지 않는다
export function suggestSlug(title: string): string {
  const words = title.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  if (!words.some((word) => /[a-z]{2}/.test(word))) return "";
  return words.join("-").slice(0, postMaxLength.slug).replace(/-$/, "");
}

// 공개 버튼의 글자. 누르면 생기는 일을 그대로 적는다
export function getPublishLabel(status: PostStatus, isFuture: boolean): string {
  if (status === "published") return isFuture ? "예약으로 바꾸기" : "공개 글에 반영";
  if (status === "scheduled") return isFuture ? "예약 글 저장" : "지금 공개하기";
  return isFuture ? "예약하기" : "공개하기";
}

// 공개한 글은 요약이 꼭 있으므로 초안만 살핀다
export function getPostStatus(drafts: readonly AdminPostSummary[], totalCount: number, publishedCount: number): ContentStatus {
  if (totalCount === 0) return { filled: 0, total: 1, missing: ["글을 아직 쓰지 않았습니다"] };
  const withoutSummary = drafts.filter(({ summary }) => !summary.trim());
  const isPublished = publishedCount > 0;
  return {
    filled: totalCount - withoutSummary.length + (isPublished ? 1 : 0),
    total: totalCount + 1,
    missing: [
      ...(isPublished ? [] : ["공개한 글이 없습니다"]),
      ...withoutSummary.map(({ title }) => `${title}: 초안의 요약이 비어 있습니다`),
    ],
  };
}

export interface PostCategoryFormValues {
  name: string;
  slug: string;
}

export function toCategoryFormValues({ name, slug }: PostCategory): PostCategoryFormValues {
  return { name, slug };
}
