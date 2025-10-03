// API-related type definitions

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  token: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  role: "brand" | "influencer";
}

export interface SignupResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  token: string;
}

export interface CreateBrandRequest {
  name: string;
  description: string;
  logo?: string;
  website?: string;
  industry: string;
}

export interface CreateInfluencerRequest {
  name: string;
  bio: string;
  profileImage: string;
  coverImage: string;
  tags: string[];
  socialMedia: {
    platform: string;
    handle: string;
    followers: number;
    engagement: number;
  }[];
}

export interface CreateCampaignRequest {
  title: string;
  description: string;
  budget: number;
  startDate: string;
  endDate: string;
  requirements: string[];
  deliverables: string[];
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface SearchParams extends PaginationParams {
  query?: string;
  filters?: Record<string, any>;
}
