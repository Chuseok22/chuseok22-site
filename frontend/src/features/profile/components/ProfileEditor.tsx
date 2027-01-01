import { requireAdmin } from "@/shared/lib/adminSession";
import { getProfile } from "../api/getProfile";
import { toProfileFormValues } from "../model/profileForm";
import { ProfileForm } from "./ProfileForm";

export async function ProfileEditor() {
  await requireAdmin();
  const profile = await getProfile();
  return <ProfileForm initialValues={toProfileFormValues(profile)} avatarUrl={profile?.avatarUrl ?? null} />;
}
