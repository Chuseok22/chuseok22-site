import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { Background, Qualification, RecordGroup, RecordRow } from "./types";

export interface RecordGroupFormValues {
  title: string;
  rows: Required<RecordRow>[];
}

export type QualificationFormValues = Omit<Qualification, "id">;

export const backgroundAdminPath = "/admin/background";
export const recordGroupAdminPath = `${backgroundAdminPath}/groups`;
export const qualificationAdminPath = `${backgroundAdminPath}/qualifications`;

export const emptyRecordRow: Required<RecordRow> = { period: "", title: "", description: "" };
export const emptyRecordGroup: RecordGroupFormValues = { title: "", rows: [emptyRecordRow] };
export const emptyQualification: QualificationFormValues = { name: "", description: "", issuer: "", date: "" };

export function toRecordGroupFormValues({ title, rows }: RecordGroup): RecordGroupFormValues {
  return { title, rows: rows.map((row) => ({ ...emptyRecordRow, ...row })) };
}

// 백엔드 검증과 같은 길이다
export const recordGroupMaxLength = { title: 100, period: 50, rowTitle: 200, description: 500 };
export const qualificationMaxLength = { name: 100, description: 200, issuer: 100, date: 50 };

export function getBackgroundStatus({ groups, qualifications }: Background): ContentStatus {
  const missing = [
    ...(groups.length === 0 ? ["학력과 활동을 아직 쓰지 않았습니다"] : []),
    ...(qualifications.length === 0 ? ["자격을 아직 쓰지 않았습니다"] : []),
  ];
  return { filled: 2 - missing.length, total: 2, missing };
}
