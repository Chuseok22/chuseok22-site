import { getProfile } from "../api/getProfile";
import { toExternalLinks } from "../model/externalLinks";
import { Hero } from "./Hero";

export async function ProfileHero() {
  const profile = await getProfile();
  return profile ? <Hero profile={profile} links={toExternalLinks(profile)} /> : null;
}
