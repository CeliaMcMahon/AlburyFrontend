import { useQuery } from "@tanstack/react-query";
import { Idea } from "../../types";
import { fetchIdeaQuery } from "./queries/fetchIdeaQuery";
import useUser from "../Auth/useUser";

interface UseIdeaResult {
  idea?: Idea;
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
}

/**
 * Custom hook for fetching an idea from the API with authorization.
 *
 * @param ideaId The ID of the idea to fetch.
 * @returns {UseIdeaResult} An object containing the fetched idea and the query state.
 */
export function useIdea(ideaId: string): UseIdeaResult {
  // Retrieve token using useUser custom hook
  const { bearerToken: token } = useUser(); // Retrieve bearerToken

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["idea", ideaId],
    // Fetch the idea using fetchIdeaQuery with the token.
    queryFn: () =>
      fetchIdeaQuery({ queryKey: ["idea", ideaId], token: token! }),
    // Enable query only when the token is available and not loading.
    enabled: !!token,
    staleTime: 1000 * 60 * 60, // Cache the data for 1 hour
  });

  return {
    idea: data?.idea, // Handle optional chaining in case data is undefined
    isLoading,
    isError,
    error,
  };
}
