import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchIdeasQuery } from "./queries/listIdeasQuery";
import { useMemo } from "react";
import { Idea } from "../../types";

/**
 * Custom hook for fetching ideas.
 *
 * @returns {Object} An object containing ideas and query status
 * @property {Idea[] | undefined} ideas - An array of fetched ideas, or undefined if not yet loaded
 * @property {boolean} isLoading - Indicates if the query is currently loading
 * @property {boolean} isError - Indicates if an error occurred during the query
 * @property {Error | null | undefined} error - The error object if an error occurred, or null/undefined otherwise
 */
export function useIdeas(): {
  ideas?: Idea[];
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
} {
  const { data, isLoading, isError, error } = useInfiniteQuery({
    queryKey: ["ideas"],
    queryFn: fetchIdeasQuery,
    initialPageParam: 0,
    getNextPageParam: () => null,
  });

  const ideas = useMemo(() => {
    return data?.pages.flatMap((page) => page.ideas);
  }, [data]);

  return { ideas, isLoading, isError, error };
}
