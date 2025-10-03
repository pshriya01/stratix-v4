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

export interface CreateCampaignRequest {
  title: string;
  description: string;
  budget: number;
  startDate: string;
  endDate: string;
  requirements: string[];
  deliverables: string[];
}

export interface UpdateCampaignRequest {
  title?: string;
  description?: string;
  budget?: number;
  startDate?: string;
  endDate?: string;
  requirements?: string[];
  deliverables?: string[];
  status?: "draft" | "active" | "completed" | "cancelled";
}

export interface CampaignFilters {
  status?: string;
  brandId?: string;
  influencerId?: string;
  minBudget?: number;
  maxBudget?: number;
  search?: string;
  sortBy?: "budget" | "startDate" | "endDate" | "createdAt";
  sortOrder?: "asc" | "desc";
}
