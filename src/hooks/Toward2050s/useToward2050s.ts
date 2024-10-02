import { useQuery } from "@tanstack/react-query";
import { Toward2050 } from "../../types";
import { fetchToward2050Query } from "./queries/fetchToward2050sQuery";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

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
 * Custom hook for fetching Toward2050 data from the API.
 * @returns {UseToward2050Result} An object containing the fetched toward2050s and the query state.
 */
export function useToward2050(): UseToward2050Result {
  // Retrieve token using useUser custom hook
  const { getToken } = useUser(); // Retrieve bearerToken
  const [token, setToken] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchToken = async () => {
      const newToken = await getToken();
      setToken(newToken);
    };
    fetchToken();
  }, [getToken, token]);

  const {
    data: toward2050s,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["toward2050"],
    // Fetch toward2050s using fetchToward2050Query function with the token.
    queryFn: () => fetchToward2050Query(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    toward2050s,
    isLoading,
    isError,
    error,
  };
}
