import { getRecentPosts } from "@/features/post/api/getPosts";
import { blogPath, rssPath, toPostPath } from "@/features/post/model/postPath";
import type { PostSummary } from "@/features/post/model/types";
import { escapeXml } from "@/shared/lib/markup";
import { blogDescription, siteName, toAbsoluteUrl } from "@/shared/lib/site";

function toItem(post: PostSummary): string {
  const url = escapeXml(toAbsoluteUrl(toPostPath(post.slug)));
  return `<item>
<title>${escapeXml(post.title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<description>${escapeXml(post.summary)}</description>
<category>${escapeXml(post.category.name)}</category>
<pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
</item>`;
}

export async function GET() {
  const posts = await getRecentPosts();
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${siteName}</title>
<link>${toAbsoluteUrl(blogPath)}</link>
<description>${blogDescription}</description>
<language>ko</language>
<atom:link href="${toAbsoluteUrl(rssPath)}" rel="self" type="application/rss+xml"/>
${posts.map(toItem).join("\n")}
</channel>
</rss>
`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
