import { useState, useEffect, useCallback } from "react";
import { brandService } from "../services/brandService";
import { Brand, BrandFilters } from "../types/brand.types";

export function useBrands(filters?: BrandFilters) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBrands = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await brandService.getBrands(filters);
      setBrands(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch brands";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  const refetch = useCallback(() => {
    fetchBrands();
  }, [fetchBrands]);

  return {
    brands,
    isLoading,
    error,
    refetch,
  };
}

export function useBrand(id: string) {
  const [brand, setBrand] = useState<Brand | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBrand = useCallback(async () => {
    if (!id) return;

    try {
      setIsLoading(true);
      setError(null);
      const data = await brandService.getBrand(id);
      setBrand(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch brand";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBrand();
  }, [fetchBrand]);

  return {
    brand,
    isLoading,
    error,
    refetch: fetchBrand,
  };
}
