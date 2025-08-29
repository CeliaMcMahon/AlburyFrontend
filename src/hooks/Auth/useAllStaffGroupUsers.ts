import { useGraphToken } from "./useGraphToken";
import { useQuery } from "@tanstack/react-query";
import { fetchAllStaffGroupUsersQuery } from "./queries/fetchAllStaffGroupQuery"

interface UseAllStaffGroupUsersResult {
  // The fetched array of users, or undefined if not yet loaded.
  users?: Array<{
    id: string;
    displayName: string;
    mail: string;
  }>;
  // Indicates whether the users are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Fetches all users from the Microsoft Graph API who are in the All_FTE_AlburyCity_People group.
 * Uses the Microsoft Graph token to query the list of users in that group.
 *
 * @returns {UseAllStaffGroupUsersResult} An object containing the fetched users and query state.
 */
export default function useAllStaffGroupUsers(): UseAllStaffGroupUsersResult {
  const { token, isLoading: graphTokenLoading } = useGraphToken(); // Fetch the Graph API token using useGraphToken hook

  const {
    data: users,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["groupUsers"], // Unique key for this query
    queryFn: () => fetchAllStaffGroupUsersQuery(token!), // Function to fetch users from the API
    enabled: !!token && !graphTokenLoading, // Ensure the query only runs when the token is available and not loading
    staleTime: 1000 * 60 * 60, // Data remains fresh for 1 hour
  });

  return { users, isLoading, isError, error }; // Return the fetched users and query state
}
