import { useQuery } from "@tanstack/react-query";
import { SuccessPillar } from "../../types";
import { fetchSuccessPillarQuery } from "./queries/fetchSuccessPillarsQuery";

interface UseSuccessPillarResult {
  // Array of fetched SuccessPillar documents, or undefined if not yet loaded.
  successPillars?: SuccessPillar[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching SuccessPillar data.
 * @returns {UseSuccessPillarResult} An object containing the fetched documents and query state.
 */
export function useSuccessPillar(): UseSuccessPillarResult {
  const {
    data: successPillars,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["successPillar"],
    // The function that fetches the data.
    queryFn: fetchSuccessPillarQuery,
  });

  // Return the state of the query
  return {
    successPillars,
    isLoading,
    isError,
    error,
  };
}
