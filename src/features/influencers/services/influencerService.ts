import {
  Influencer,
  CreateInfluencerRequest,
  UpdateInfluencerRequest,
  InfluencerFilters,
} from "../types/influencer.types";
import { authService } from "../../auth/services/authService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export class InfluencerService {
  private static instance: InfluencerService;

  static getInstance(): InfluencerService {
    if (!InfluencerService.instance) {
      InfluencerService.instance = new InfluencerService();
    }
    return InfluencerService.instance;
  }

  private getAuthHeaders() {
    const token = authService.getToken();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async getInfluencers(filters?: InfluencerFilters): Promise<Influencer[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.platform) params.append("platform", filters.platform);
      if (filters?.minFollowers)
        params.append("minFollowers", filters.minFollowers.toString());
      if (filters?.maxFollowers)
        params.append("maxFollowers", filters.maxFollowers.toString());
      if (filters?.tags) params.append("tags", filters.tags.join(","));
      if (filters?.search) params.append("search", filters.search);
      if (filters?.isTopCreator !== undefined)
        params.append("isTopCreator", filters.isTopCreator.toString());
      if (filters?.sortBy) params.append("sortBy", filters.sortBy);
      if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder);

      const response = await fetch(`${API_BASE_URL}/influencers?${params}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch influencers");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch influencers");
    }
  }

  async getInfluencer(id: string): Promise<Influencer> {
    try {
      const response = await fetch(`${API_BASE_URL}/influencers/${id}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch influencer");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch influencer");
    }
  }

  async createInfluencer(
    influencerData: CreateInfluencerRequest
  ): Promise<Influencer> {
    try {
      const response = await fetch(`${API_BASE_URL}/influencers`, {
        method: "POST",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(influencerData),
      });

      if (!response.ok) {
        throw new Error("Failed to create influencer");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to create influencer");
    }
  }

  async updateInfluencer(
    id: string,
    influencerData: UpdateInfluencerRequest
  ): Promise<Influencer> {
    try {
      const response = await fetch(`${API_BASE_URL}/influencers/${id}`, {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(influencerData),
      });

      if (!response.ok) {
        throw new Error("Failed to update influencer");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to update influencer");
    }
  }

  async deleteInfluencer(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/influencers/${id}`, {
        method: "DELETE",
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to delete influencer");
      }
    } catch (error) {
      throw new Error("Failed to delete influencer");
    }
  }
}

export const influencerService = InfluencerService.getInstance();
