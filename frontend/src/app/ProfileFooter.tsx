import { Suspense } from "react";
import { getProfile } from "@/features/profile/api/getProfile";
import { toExternalLinks } from "@/features/profile/model/externalLinks";
import { SiteFooter } from "@/layouts/SiteFooter";
import { LoadBoundary } from "@/shared/components/LoadBoundary";

async function LoadedFooter({ isUnderShore }: { isUnderShore: boolean }) {
  const profile = await getProfile();
  return <SiteFooter name={profile?.name ?? ""} links={profile ? toExternalLinks(profile) : []} isUnderShore={isUnderShore} />;
}

export function ProfileFooter({ isUnderShore = false }: { isUnderShore?: boolean }) {
  const emptyFooter = <SiteFooter name="" links={[]} isUnderShore={isUnderShore} />;
  return (
    <LoadBoundary fallback={emptyFooter}>
      <Suspense fallback={emptyFooter}>
        <LoadedFooter isUnderShore={isUnderShore} />
      </Suspense>
    </LoadBoundary>
  );
}
