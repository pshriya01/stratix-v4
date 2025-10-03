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

export interface CreateBrandRequest {
  name: string;
  description: string;
  logo?: string;
  website?: string;
  industry: string;
}

export interface UpdateBrandRequest {
  name?: string;
  description?: string;
  logo?: string;
  website?: string;
  industry?: string;
}

export interface BrandFilters {
  industry?: string;
  search?: string;
  sortBy?: "name" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
}
