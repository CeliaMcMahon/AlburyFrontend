import { useQuery } from "@tanstack/react-query";
import { Cluster } from "../../types";
import useUser from "../Auth/useUser";
import { fetchClusterQuery } from "./queries/fetchClustersQuery";
import { useEffect, useState } from "react";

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
  // Retrieve token using useUser custom hook
  const { getToken } = useUser(); // Retrieve bearerToken
  const [token, setToken] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchToken = async () => {
      const newToken = await getToken();
      setToken(newToken);
    };
    fetchToken();
  }, [getToken, token]);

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
    enabled: !!token,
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
