import { useQuery } from "@tanstack/react-query";
import { Stage } from "../../types";
import { fetchStageQuery } from "./queries/fetchStagesQuery";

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
 * Custom hook for fetching Stage data.
 * @returns {UseStageResult} An object containing the fetched documents and query state.
 */
export function useStage(): UseStageResult {
  const {
    data: stages,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["stage"],
    // The function that fetches the data.
    queryFn: fetchStageQuery,
  });

  // Return the state of the query
  return {
    stages,
    isLoading,
    isError,
    error,
  };
}
