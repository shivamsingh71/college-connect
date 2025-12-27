
export enum UserRole {
  STUDENT = 'STUDENT',
  ALUMNI = 'ALUMNI',
  PROFESSIONAL = 'PROFESSIONAL'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  college: string;
  avatar: string;
  bio: string;
  skills?: string[];
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  authorAvatar: string;
  content: string;
  timestamp: string;
  type: 'general' | 'opportunity' | 'roadmap';
  title?: string;
  link?: string;
  tags?: string[];
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  steps: { title: string; description: string }[];
  author: string;
}
