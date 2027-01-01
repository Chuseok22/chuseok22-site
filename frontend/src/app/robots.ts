import type { MetadataRoute } from "next";
import { toAbsoluteUrl } from "@/shared/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: toAbsoluteUrl("/sitemap.xml") };
}
