import { useQuery } from "@tanstack/react-query";
import { Impact } from "../../types";
import { fetchImpactQuery } from "./queries/fetchImpactsQuery";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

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
  // Retrieve token using useUser custom hook\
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
    enabled: !!token,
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
