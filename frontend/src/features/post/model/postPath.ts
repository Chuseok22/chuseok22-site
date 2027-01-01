export const blogPath = "/blog";
export const rssPath = "/rss.xml";

// 백엔드의 SlugPattern과 같다
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SLUG_MAX_LENGTH = 100;

// 모양이 다른 주소는 백엔드에 묻지 않고 없는 글로 본다
export function isPostSlug(slug: string): boolean {
  return slug.length <= SLUG_MAX_LENGTH && SLUG.test(slug);
}

export function toPostPath(slug: string): string {
  return `${blogPath}/${slug}`;
}
