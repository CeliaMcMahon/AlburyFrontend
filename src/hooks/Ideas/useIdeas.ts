import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchIdeasQuery } from "./queries/fetchIdeasQuery";
import { useEffect, useMemo } from "react";
import { Idea } from "../../types";
import { useGraphToken } from "../Auth/useGraphToken";

interface UseIdeasResult {
  // Array of fetched ideas, or undefined if not yet loaded.
  ideas?: Idea[];
  // Indicates whether the ideas are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
  // Fetch the next page of ideas.
  fetchNextPage: () => void;
  // Indicates whether the next page of ideas is being requested.
  isFetchingNextPage: boolean;
  // Indicates whether there is a next page of ideas to fetch.
  hasNextPage: boolean;
}

/**
 * Custom hook for fetching ideas with pagination and authorization.
 * Pagination is structured but disabled for now (no next page logic).
 * 
 * @returns {UseIdeasResult} An object containing the fetched ideas and query state.
 */
export function useIdeas(): UseIdeasResult {
  // Retrieve token using useGraphToken custom hook
  const { token, isLoading: tokenLoading } = useGraphToken();

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["ideas"],
    // Fetch ideas using fetchIdeasQuery with token.
    queryFn: ({ pageParam = 0 }) => fetchIdeasQuery({ pageParam, token: token! }),
    // Enable query only when token is available and not loading.
    enabled: !!token && !tokenLoading,
    initialPageParam: 0,
    // Future-proof pagination structure, but no further pages are fetched for now
    getNextPageParam: (lastPage) => null, // Always return null to stop further pagination
  });

  // Fetch all pages as long as there are more pages to fetch
  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, fetchNextPage, isFetchingNextPage]);

  // Flatten the pages into a single array of ideas
  const ideas = useMemo(() => {
    return data?.pages.flatMap((page) => page.ideas);
  }, [data]);

  return {
    ideas,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
