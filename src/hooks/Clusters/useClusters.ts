import { useQuery } from "@tanstack/react-query";
import { Cluster } from "../../types";
import { useGraphToken } from "../Auth/useGraphToken";
import { fetchClusterQuery } from "./queries/fetchClustersQuery";

interface UseClusterResult {
  // Array of fetched Cluster documents, or undefined if not yet loaded.
  clusters?: Cluster[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching Cluster data from the API.
 * @returns {UseClusterResult} An object containing the fetched clusters and the query state.
 */
export function useCluster(): UseClusterResult {
  // Retrieve token using useGraphToken custom hook
  const { token, isLoading: tokenLoading } = useGraphToken();

  const {
    data: clusters,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["cluster"],
    // Fetch clusters using fetchClusterQuery function with the token.
    queryFn: () => fetchClusterQuery(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token && !tokenLoading,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    clusters,
    isLoading,
    isError,
    error,
  };
}
