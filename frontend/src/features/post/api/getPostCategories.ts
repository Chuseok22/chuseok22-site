import "server-only";
import { connection } from "next/server";
import { requestBackend } from "@/shared/lib/backend";
import type { PostCategory } from "../model/types";

export async function getPostCategories(): Promise<readonly PostCategory[]> {
  await connection();
  return requestBackend("/api/post-categories");
}
