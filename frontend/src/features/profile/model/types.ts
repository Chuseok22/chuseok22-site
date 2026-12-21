export interface Profile {
  name: string;
  englishName: string;
  role: string;
  introLines: readonly [string, string];
  avatarUrl: string | null;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}
