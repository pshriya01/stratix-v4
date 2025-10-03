export interface User {
  id: string;
  email: string;
  name: string;
  role: "brand" | "influencer" | "admin";
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  role: "brand" | "influencer";
}

export interface SignupResponse {
  user: User;
  token: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
