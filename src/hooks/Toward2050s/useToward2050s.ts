import { useQuery } from "@tanstack/react-query";
import { Toward2050 } from "../../types";
import { fetchToward2050Query } from "./queries/fetchToward2050sQuery";

interface UseToward2050Result {
  // Array of fetched Toward2050 documents, or undefined if not yet loaded.
  toward2050s?: Toward2050[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching Toward2050 data.
 * @returns {UseToward2050Result} An object containing the fetched documents and query state.
 */
export function useToward2050(): UseToward2050Result {
  const {
    data: toward2050s,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["toward2050"],
    // The function that fetches the data.
    queryFn: fetchToward2050Query,
  });

  // Return the state of the query
  return {
    toward2050s,
    isLoading,
    isError,
    error,
  };
}
