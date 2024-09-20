import { useQuery } from "@tanstack/react-query";
import { Cluster } from "../../types";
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
 * Custom hook for fetching Cluster data.
 * @returns {UseClusterResult} An object containing the fetched documents and query state.
 */
export function useCluster(): UseClusterResult {
  const {
    data: clusters,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["cluster"],
    // The function that fetches the data.
    queryFn: fetchClusterQuery,
  });

  // Return the state of the query
  return {
    clusters,
    isLoading,
    isError,
    error,
  };
}
