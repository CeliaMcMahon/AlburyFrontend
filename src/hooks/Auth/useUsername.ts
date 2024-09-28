import { useGraphToken } from "./useGraphToken";
import { useQuery } from "@tanstack/react-query";
import { fetchUsernameQuery } from "./queries/fetchUsernameQuery";

interface UseUsernameResult {
  // The fetched username, or undefined if not yet loaded.
  username?: string;
  // Indicates whether the username is currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Fetches the username of a user from the Microsoft Graph API.
 * @param userId The ID of the user to fetch the username for.
 * @returns {UseUsernameResult} An object containing the fetched username and query state.
 */
export default function useUsername(userId: string): UseUsernameResult {
  const { token, isLoading: graphTokenLoading } = useGraphToken();
  const {
    data: username,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["username", userId],
    queryFn: () => fetchUsernameQuery(token!, userId),
    enabled: !!token && !graphTokenLoading && !!userId,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  return { username, isLoading, isError, error };
}
