import { useState, useEffect, useCallback } from "react";
import { influencerService } from "../services/influencerService";
import { Influencer, InfluencerFilters } from "../types/influencer.types";

export function useInfluencers(filters?: InfluencerFilters) {
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInfluencers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await influencerService.getInfluencers(filters);
      setInfluencers(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch influencers";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchInfluencers();
  }, [fetchInfluencers]);

  const refetch = useCallback(() => {
    fetchInfluencers();
  }, [fetchInfluencers]);

  return {
    influencers,
    isLoading,
    error,
    refetch,
  };
}

export function useInfluencer(id: string) {
  const [influencer, setInfluencer] = useState<Influencer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInfluencer = useCallback(async () => {
    if (!id) return;

    try {
      setIsLoading(true);
      setError(null);
      const data = await influencerService.getInfluencer(id);
      setInfluencer(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch influencer";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchInfluencer();
  }, [fetchInfluencer]);

  return {
    influencer,
    isLoading,
    error,
    refetch: fetchInfluencer,
  };
}
