export type UserRole = 'admin' | 'publisher' | 'manager' | 'author' | 'editor' | 'typesetter' | 'designer' | 'beta-reader';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
}

export type ProjectStatus = 'planning' | 'writing' | 'editing' | 'proofreading' | 'typesetting' | 'cover-design' | 'published';

export interface Project {
  id: string;
  title: string;
  description: string;
  authorId: string;
  status: ProjectStatus;
  metadata: {
    isbn?: string;
    udk?: string;
    bbk?: string;
    genres: string[];
    targetAudience?: string;
  };
  createdAt: any;
  updatedAt: any;
}

export type ChapterType = 'part' | 'chapter' | 'scene';
export type ChapterStatus = 'draft' | 'review' | 'final';

export interface Chapter {
  id: string;
  projectId: string;
  title: string;
  content: string;
  order: number;
  type: ChapterType;
  status: ChapterStatus;
}

export interface Character {
  id: string;
  projectId: string;
  name: string;
  description: string;
  traits: string;
  motivation: string;
  imageUrl?: string;
}

export interface Location {
  id: string;
  projectId: string;
  name: string;
  description: string;
  mapUrl?: string;
}

export interface TimelineEvent {
  id: string;
  projectId: string;
  title: string;
  date: string;
  description: string;
  chapterId?: string;
}

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  assigneeId: string;
  status: TaskStatus;
  dueDate: any;
  priority: TaskPriority;
}

export type CommentType = 'plot' | 'style' | 'grammar' | 'other';

export interface Comment {
  id: string;
  projectId: string;
  chapterId: string;
  authorId: string;
  text: string;
  selection?: string;
  type: CommentType;
  resolved: boolean;
  createdAt: any;
}

// Module 6: AI Muse
export interface AIAnalysis {
  id: string;
  projectId: string;
  chapterId: string;
  type: 'plot_suggestions' | 'style_analysis' | 'logic_holes';
  content: any;
  createdAt: any;
}

// Module 7: World Hub
export interface WikiEntry {
  id: string;
  projectId: string;
  title: string;
  content: string;
  category: 'term' | 'date' | 'class' | 'other';
  createdAt: any;
}

export interface ConLang {
  id: string;
  projectId: string;
  name: string;
  phonetics: string;
  vocabulary: Record<string, string>;
  grammarRules: string;
}

export interface Moodboard {
  id: string;
  projectId: string;
  chapterId?: string;
  title: string;
  assets: { type: 'image' | 'audio' | 'color'; url: string; label?: string }[];
}

export interface FamilyTree {
  id: string;
  projectId: string;
  name: string;
  members: { id: string; name: string; parentId?: string; traits: string[] }[];
}

// Module 8: Legal Vault
export interface LegalDoc {
  id: string;
  projectId: string;
  title: string;
  type: 'contract' | 'deposit' | 'rights';
  content: string;
  timestamp: any;
  hash?: string; // For blockchain simulation
}

export interface RightsRecord {
  id: string;
  projectId: string;
  type: 'audio' | 'translation' | 'film' | 'merch';
  status: 'available' | 'sold' | 'expired';
  buyer?: string;
  expiryDate?: any;
}

// Module 9: Reader Portal
export interface LivePost {
  id: string;
  projectId: string;
  chapterId: string;
  publishedAt: any;
  reactions: Record<string, number>;
  donations: number;
}

export interface BetaFeedback {
  id: string;
  projectId: string;
  userId: string;
  chapterId: string;
  heatmap: number[]; // Array of indices where user stopped/re-read
  comments: string;
}

export interface PlotVote {
  id: string;
  projectId: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
  active: boolean;
  expiresAt: any;
}
