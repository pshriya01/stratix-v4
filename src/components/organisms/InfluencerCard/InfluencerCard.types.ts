interface SocialMedia {
  platform: "x" | "youtube" | "facebook" | "instagram" | "tiktok";
  followers: string;
}

export interface InfluencerCardProps {
  id: string;
  name: string;
  profileImage: string;
  coverImage: string;
  tags: string;
  socialMedia: SocialMedia[];
  isTopCreator?: boolean;
  rating?: number;
  onClick?: () => void;
}
