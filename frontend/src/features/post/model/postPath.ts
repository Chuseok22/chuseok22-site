export const blogPath = "/blog";
export const rssPath = "/rss.xml";

export function toPostPath(slug: string): string {
  return `${blogPath}/${slug}`;
}
