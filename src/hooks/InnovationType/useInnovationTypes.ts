import { useQuery } from "@tanstack/react-query";
import { InnovationType } from "../../types";
import { useGraphToken } from "../Auth/useGraphToken";
import { fetchInnovationTypeQuery } from "./queries/fetchInnovationTypesQuery";

interface UseInnovationTypeResult {
  // Array of fetched InnovationType documents, or undefined if not yet loaded.
  innovationTypes?: InnovationType[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching InnovationType data from the API.
 * @returns {UseInnovationTypeResult} An object containing the fetched innovationTypes and the query state.
 */
export function useInnovationType(): UseInnovationTypeResult {
  // Retrieve token using useGraphToken custom hook
  const { token, isLoading: tokenLoading } = useGraphToken();

  const {
    data: innovationTypes,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["innovationType"],
    // Fetch innovationTypes using fetchInnovationTypeQuery function with the token.
    queryFn: () => fetchInnovationTypeQuery(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token && !tokenLoading,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    innovationTypes,
    isLoading,
    isError,
    error,
  };
}
