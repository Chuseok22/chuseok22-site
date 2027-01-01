export interface Profile {
  name: string;
  englishName: string;
  role: string;
  introLines: readonly [string, string];
  avatarUrl: string | null;
  avatarFileId: string | null;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}
