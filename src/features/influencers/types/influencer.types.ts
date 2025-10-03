export interface SocialMedia {
  platform: "instagram" | "facebook" | "youtube" | "x" | "tiktok";
  handle: string;
  followers: number;
  engagement: number;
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

export interface UpdateInfluencerRequest {
  name?: string;
  bio?: string;
  profileImage?: string;
  coverImage?: string;
  tags?: string[];
  socialMedia?: SocialMedia[];
}

export interface InfluencerFilters {
  platform?: string;
  minFollowers?: number;
  maxFollowers?: number;
  tags?: string[];
  search?: string;
  isTopCreator?: boolean;
  sortBy?: "followers" | "engagement" | "rating" | "createdAt";
  sortOrder?: "asc" | "desc";
}
