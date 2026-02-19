export interface Profile {
  id: string;
  name: string;
  bio: string;
  profile_picture: string;
  linkedin: string;
  github: string;
  twitter: string;
  skills: string[];
  endorsements: Record<string, number>;
  theme: string;
}
