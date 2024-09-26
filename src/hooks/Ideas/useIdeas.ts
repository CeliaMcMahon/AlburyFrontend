import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchIdeasQuery } from "./queries/fetchIdeasQuery";
import { useEffect, useMemo } from "react";
import { Idea } from "../../types";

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
 * Custom hook for fetching ideas.
 * TODO: Pagination should be added.
 * @returns {UseIdeasResult} An object containing the fetched ideas and query state.
 */
export function useIdeas(): UseIdeasResult {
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
    queryFn: fetchIdeasQuery,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  // Fetch all pages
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
