import {
  Campaign,
  CreateCampaignRequest,
  UpdateCampaignRequest,
  CampaignFilters,
} from "../types/campaign.types";
import { authService } from "../../auth/services/authService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export class CampaignService {
  private static instance: CampaignService;

  static getInstance(): CampaignService {
    if (!CampaignService.instance) {
      CampaignService.instance = new CampaignService();
    }
    return CampaignService.instance;
  }

  private getAuthHeaders() {
    const token = authService.getToken();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async getCampaigns(filters?: CampaignFilters): Promise<Campaign[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append("status", filters.status);
      if (filters?.brandId) params.append("brandId", filters.brandId);
      if (filters?.influencerId)
        params.append("influencerId", filters.influencerId);
      if (filters?.minBudget)
        params.append("minBudget", filters.minBudget.toString());
      if (filters?.maxBudget)
        params.append("maxBudget", filters.maxBudget.toString());
      if (filters?.search) params.append("search", filters.search);
      if (filters?.sortBy) params.append("sortBy", filters.sortBy);
      if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder);

      const response = await fetch(`${API_BASE_URL}/campaigns?${params}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch campaigns");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch campaigns");
    }
  }

  async getCampaign(id: string): Promise<Campaign> {
    try {
      const response = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch campaign");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch campaign");
    }
  }

  async createCampaign(campaignData: CreateCampaignRequest): Promise<Campaign> {
    try {
      const response = await fetch(`${API_BASE_URL}/campaigns`, {
        method: "POST",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(campaignData),
      });

      if (!response.ok) {
        throw new Error("Failed to create campaign");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to create campaign");
    }
  }

  async updateCampaign(
    id: string,
    campaignData: UpdateCampaignRequest
  ): Promise<Campaign> {
    try {
      const response = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(campaignData),
      });

      if (!response.ok) {
        throw new Error("Failed to update campaign");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to update campaign");
    }
  }

  async deleteCampaign(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
        method: "DELETE",
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to delete campaign");
      }
    } catch (error) {
      throw new Error("Failed to delete campaign");
    }
  }
}

export const campaignService = CampaignService.getInstance();
