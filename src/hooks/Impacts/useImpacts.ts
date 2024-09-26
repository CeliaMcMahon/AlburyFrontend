import { useQuery } from "@tanstack/react-query";
import { Impact } from "../../types";
import { useGraphToken } from "../Auth/useGraphToken";
import { fetchImpactQuery } from "./queries/fetchImpactsQuery";

interface UseImpactResult {
  // Array of fetched Impact documents, or undefined if not yet loaded.
  impacts?: Impact[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching Impact data from the API.
 * @returns {UseImpactResult} An object containing the fetched impacts and the query state.
 */
export function useImpact(): UseImpactResult {
  // Retrieve token using useGraphToken custom hook
  const { token, isLoading: tokenLoading } = useGraphToken();

  const {
    data: impacts,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["impact"],
    // Fetch impacts using fetchImpactQuery function with the token.
    queryFn: () => fetchImpactQuery(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token && !tokenLoading,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    impacts,
    isLoading,
    isError,
    error,
  };
}
