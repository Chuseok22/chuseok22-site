import type { ExternalLink } from "@/shared/lib/externalLink";
import type { Profile } from "./types";

export function toExternalLinks(profile: Profile): ExternalLink[] {
  const links: ExternalLink[] = [];
  if (profile.githubUrl) {
    links.push({ label: "GitHub", href: profile.githubUrl, kind: "github" });
  }
  if (profile.linkedinUrl) {
    links.push({ label: "LinkedIn", href: profile.linkedinUrl, kind: "linkedin" });
  }
  if (profile.email) {
    links.push({ label: "이메일", href: `mailto:${profile.email}`, kind: "email" });
  }
  return links;
}
