import {
  Brand,
  CreateBrandRequest,
  UpdateBrandRequest,
  BrandFilters,
} from "../types/brand.types";
import { authService } from "../../auth/services/authService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export class BrandService {
  private static instance: BrandService;

  static getInstance(): BrandService {
    if (!BrandService.instance) {
      BrandService.instance = new BrandService();
    }
    return BrandService.instance;
  }

  private getAuthHeaders() {
    const token = authService.getToken();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async getBrands(filters?: BrandFilters): Promise<Brand[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.industry) params.append("industry", filters.industry);
      if (filters?.search) params.append("search", filters.search);
      if (filters?.sortBy) params.append("sortBy", filters.sortBy);
      if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder);

      const response = await fetch(`${API_BASE_URL}/brands?${params}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch brands");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch brands");
    }
  }

  async getBrand(id: string): Promise<Brand> {
    try {
      const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch brand");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to fetch brand");
    }
  }

  async createBrand(brandData: CreateBrandRequest): Promise<Brand> {
    try {
      const response = await fetch(`${API_BASE_URL}/brands`, {
        method: "POST",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(brandData),
      });

      if (!response.ok) {
        throw new Error("Failed to create brand");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to create brand");
    }
  }

  async updateBrand(id: string, brandData: UpdateBrandRequest): Promise<Brand> {
    try {
      const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(brandData),
      });

      if (!response.ok) {
        throw new Error("Failed to update brand");
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      throw new Error("Failed to update brand");
    }
  }

  async deleteBrand(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
        method: "DELETE",
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to delete brand");
      }
    } catch (error) {
      throw new Error("Failed to delete brand");
    }
  }
}

export const brandService = BrandService.getInstance();
