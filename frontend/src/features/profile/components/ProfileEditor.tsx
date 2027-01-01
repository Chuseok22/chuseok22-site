import { requireAdmin } from "@/shared/lib/adminSession";
import { getProfile } from "../api/getProfile";
import { toProfileFormValues } from "../model/profileForm";
import { ProfileForm } from "./ProfileForm";

export async function ProfileEditor() {
  await requireAdmin();
  return <ProfileForm initialValues={toProfileFormValues(await getProfile())} />;
}
