import { useQuery } from "@tanstack/react-query";
import { Impact } from "../../types";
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
 * Custom hook for fetching Impact data.
 * @returns {UseImpactResult} An object containing the fetched documents and query state.
 */
export function useImpact(): UseImpactResult {
  const {
    data: impacts,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["impact"],
    // The function that fetches the data.
    queryFn: fetchImpactQuery,
  });

  // Return the state of the query
  return {
    impacts,
    isLoading,
    isError,
    error,
  };
}
