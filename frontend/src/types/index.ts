// Frontend types
export interface User {
  id: string;
  username: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  role: string;
  status: string;
  emailVerified: boolean;
  createdAt: string;
  profile?: UserProfile;
}

export interface UserProfile {
  website?: string;
  location?: string;
  company?: string;
  githubUsername?: string;
  twitterUsername?: string;
  linkedinUrl?: string;
  createdConfigsCount: number;
  downloadedConfigsCount: number;
  reputationScore: number;
  badgeIds: string[];
}

export interface Config {
  id: string;
  title: string;
  description?: string;
  content: string;
  fileType: string;
  category?: string;
  complexityLevel?: number;
  tags: string[];
  downloadsCount: number;
  likesCount: number;
  viewsCount: number;
  verified: boolean;
  securityScanResult?: any;
  validationResult?: any;
  previewData?: any;
  version: string;
  dependencies?: any;
  license: string;
  public: boolean;
  userId: string;
  author?: User;
  createdAt: string;
  updatedAt: string;
  isLiked?: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: any;
  timestamp: string;
  requestId: string;
}

export interface CreateConfigData {
  title: string;
  description?: string;
  content: string;
  fileType: string;
  category?: string;
  tags?: string[];
  public?: boolean;
}

export interface UpdateConfigData {
  title?: string;
  description?: string;
  content?: string;
  category?: string;
  tags?: string[];
  public?: boolean;
}