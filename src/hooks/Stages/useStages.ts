import { useQuery } from "@tanstack/react-query";
import { Stage } from "../../types";
import { fetchStageQuery } from "./queries/fetchStagesQuery";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

interface UseStageResult {
  // Array of fetched Stage documents, or undefined if not yet loaded.
  stages?: Stage[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching Stage data from the API.
 * @returns {UseStageResult} An object containing the fetched stages and the query state.
 */
export function useStage(): UseStageResult {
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
    data: stages,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["stage"],
    // Fetch stages using fetchStageQuery function with the token.
    queryFn: () => fetchStageQuery(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    stages,
    isLoading,
    isError,
    error,
  };
}
