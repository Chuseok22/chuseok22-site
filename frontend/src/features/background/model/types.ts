export interface RecordRow {
  period: string;
  title: string;
  description?: string;
}

export interface RecordGroup {
  title: string;
  rows: readonly RecordRow[];
}

export interface QualificationRow {
  name: string;
  description: string;
  issuer: string;
  date: string;
}

export interface Background {
  groups: readonly RecordGroup[];
  qualifications: readonly QualificationRow[];
}
