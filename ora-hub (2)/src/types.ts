export interface LearningQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string; // e.g., "3 hours"
  isCompleted?: boolean;
  xpValue: number;
  quiz?: LearningQuizQuestion[];
  downloadablePdf?: {
    title: string;
    fileSize: string;
    url: string;
  };
  labs?: string[];
}

export interface LearningPath {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  description: string;
  duration: string; // e.g., "15 hours"
  modulesCount: number;
  progress: number; // 0 to 100
  modules: LearningModule[];
  badgeName: string;
  iconName: string; // lucide icon identifier
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Oracle SQL' | 'PL/SQL' | 'Oracle DBA' | 'RAC' | 'Data Guard' | 'GoldenGate' | 'Performance Tuning' | 'Linux for DBAs' | 'Shell Scripting' | 'OCI Cloud' | 'Oracle Interview Questions' | 'Real-time Production Issues';
  summary: string;
  content: string; // Rich text / markdown string
  author: {
    name: string;
    role: string;
    avatar: string;
    linkedIn?: string;
  };
  publishedAt: string;
  readTime: string;
  tags: string[];
  bookmarksCount: number;
  likesCount: number;
}

export interface DbaScript {
  id: string;
  title: string;
  category: 'Monitoring Scripts' | 'Performance Scripts' | 'Backup Scripts' | 'Session Kill Scripts' | 'RMAN Scripts' | 'Health Check Scripts' | 'Data Guard Scripts';
  description: string;
  code: string;
  explanation: string[];
  tips: string;
  tags: string[];
  downloadsCount: number;
  isFavorite?: boolean;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'Oracle DBA' | 'SQL' | 'PL/SQL' | 'RAC' | 'Data Guard' | 'GoldenGate' | 'Performance Tuning';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  answerSummary: string;
  detailedAnswer: string; // markdown or detailed text block
}

export interface TroubleshootingScenario {
  id: string;
  title: string;
  severity: 'Critical' | 'Major' | 'Minor';
  category: string;
  description: string;
  problem: string;
  rootCause: string;
  troubleshootingSteps: string[];
  resolutionCode?: string;
  resolution: string;
  preventionTips: string[];
}

export interface DownloadMaterial {
  id: string;
  title: string;
  type: 'PDF Guide' | 'Cheat Sheet' | 'Architecture Diagram' | 'SQL Script File' | 'Checklist';
  description: string;
  fileSize: string;
  downloadsCount: number;
  dateAdded: string;
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  upvotes: number;
}

export interface ForumPost {
  id: string;
  title: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  content: string;
  category: string;
  createdAt: string;
  upvotes: number;
  commentsCount: number;
  comments: ForumComment[];
}

export interface CertificationTrack {
  id: string;
  code: string;
  title: string;
  difficulty: string;
  description: string;
  examDetails: string;
  voucherInfo?: string;
  modules: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatar: string;
  xp: number;
  level: number;
  badges: string[];
  completedModules: string[]; // Module IDs
  bookmarkedArticles: string[]; // Article IDs
  savedScripts: string[]; // Script IDs
  certificationRegistered: string[]; // Course IDs
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  category: 'system' | 'badge' | 'forum';
  isRead: boolean;
  createdAt: string;
}
