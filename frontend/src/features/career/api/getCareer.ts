import "server-only";
import { connection } from "next/server";
import { requestBackend } from "@/shared/lib/backend";
import type { CareerEntry } from "../model/types";

export async function getCareer(): Promise<readonly CareerEntry[]> {
  // 빌드할 때 백엔드를 부르지 않고 요청마다 가져온다
  await connection();
  return requestBackend("/api/careers");
}
