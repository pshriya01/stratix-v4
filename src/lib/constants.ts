// App constants
export const APP_NAME = "Social Stratix";
export const APP_DESCRIPTION = "Connect with the Right Voices";

// API endpoints
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

// Routes
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  ONBOARDING: "/onboarding",
  BRANDS: "/brands",
  INFLUENCERS: "/influencers",
  CAMPAIGNS: "/campaigns",
  DASHBOARD: "/dashboard",
} as const;

// Theme colors
export const COLORS = {
  PRIMARY: "#783C91",
  PRIMARY_DARK: "#3F214C",
  PRIMARY_LIGHT: "#AA86B9",
  SECONDARY: "#90789B",
  TEXT_PRIMARY: "#1E002B",
  TEXT_SECONDARY: "#676767",
  BACKGROUND: "#FFFFFF",
  BORDER: "#DFDFDF",
} as const;

// Social media platforms
export const SOCIAL_PLATFORMS = {
  INSTAGRAM: "instagram",
  FACEBOOK: "facebook",
  YOUTUBE: "youtube",
  X: "x",
  TIKTOK: "tiktok",
} as const;
