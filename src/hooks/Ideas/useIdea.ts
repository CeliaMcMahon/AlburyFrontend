import { Idea } from "../../types";
import { fetchIdeaQuery } from "./queries/fetchIdeaQuery";
import { useQuery } from "@tanstack/react-query";

interface UseIdeaResult {
  idea: Idea;
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
}

/**
 * Custom hook for fetching ideas.
 * @returns {UseIdeaResult} An object containing the fetched idea and query state.
 */
export function useIdea(ideaId: string): UseIdeaResult {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["idea", ideaId],
    queryFn: fetchIdeaQuery,
  });

  return {
    idea: data?.idea as NonNullable<Idea>, // Use optional chaining to handle the case when data is undefined
    isLoading,
    isError,
    error,
  };
}
