import "server-only";
import { readAsAdmin } from "@/shared/lib/adminSession";
import { toMediaPath } from "@/shared/lib/mediaPath";
import type { UnusedFile } from "../model/types";

export async function getUnusedFiles(): Promise<UnusedFile[]> {
  const files = await readAsAdmin<UnusedFile[]>("/api/admin/stored-files/unused");
  return files.map((file) => ({ ...file, url: toMediaPath(file.url) }));
}
