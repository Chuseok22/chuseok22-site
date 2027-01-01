export interface RecordRow {
  period: string;
  title: string;
  description?: string;
}

export interface RecordGroup {
  id: string;
  title: string;
  rows: readonly RecordRow[];
}

export interface Qualification {
  id: string;
  name: string;
  description: string;
  issuer: string;
  date: string;
}

export interface Background {
  groups: readonly RecordGroup[];
  qualifications: readonly Qualification[];
}
