// Global type definitions

export interface User {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
  role: "brand" | "influencer" | "admin";
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  logo?: string;
  website?: string;
  industry: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Influencer {
  id: string;
  name: string;
  bio: string;
  profileImage: string;
  coverImage: string;
  tags: string[];
  socialMedia: SocialMedia[];
  isTopCreator?: boolean;
  rating?: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SocialMedia {
  platform: "instagram" | "facebook" | "youtube" | "x" | "tiktok";
  handle: string;
  followers: number;
  engagement: number;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  brandId: string;
  influencerId?: string;
  status: "draft" | "active" | "completed" | "cancelled";
  budget: number;
  startDate: string;
  endDate: string;
  requirements: string[];
  deliverables: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SearchFilters {
  query?: string;
  platform?: string;
  minFollowers?: number;
  maxFollowers?: number;
  tags?: string[];
  location?: string;
  sortBy?: "followers" | "engagement" | "rating" | "createdAt";
  sortOrder?: "asc" | "desc";
}
