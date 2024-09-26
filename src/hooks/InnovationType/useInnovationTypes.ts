import { useQuery } from "@tanstack/react-query";
import { InnovationType } from "../../types";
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
 * Custom hook for fetching InnovationType data.
 * @returns {UseInnovationTypeResult} An object containing the fetched documents and query state.
 */
export function useInnovationType(): UseInnovationTypeResult {
  const {
    data: innovationTypes,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["innovationType"],
    // The function that fetches the data.
    queryFn: fetchInnovationTypeQuery,
  });

  // Return the state of the query
  return {
    innovationTypes,
    isLoading,
    isError,
    error,
  };
}
