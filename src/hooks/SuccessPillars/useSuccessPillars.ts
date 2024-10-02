import { useQuery } from "@tanstack/react-query";
import { SuccessPillar } from "../../types";
import { fetchSuccessPillarQuery } from "./queries/fetchSuccessPillarsQuery";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

interface UseSuccessPillarResult {
  // Array of fetched SuccessPillar documents, or undefined if not yet loaded.
  successPillars?: SuccessPillar[];
  // Indicates whether the documents are currently being fetched.
  isLoading: boolean;
  // Indicates whether an error occurred during fetching.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

/**
 * Custom hook for fetching SuccessPillar data from the API.
 * @returns {UseSuccessPillarResult} An object containing the fetched successPillars and the query state.
 */
export function useSuccessPillar(): UseSuccessPillarResult {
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
    data: successPillars,
    isLoading,
    isError,
    error,
  } = useQuery({
    // Unique query key to identify the query and cache the result.
    queryKey: ["successPillar"],
    // Fetch successPillars using fetchSuccessPillarQuery function with the token.
    queryFn: () => fetchSuccessPillarQuery(token!),
    // Enable the query only when token is available and not loading.
    enabled: !!token,
    // Cache the data for 1 hour.
    staleTime: 1000 * 60 * 60,
  });

  return {
    successPillars,
    isLoading,
    isError,
    error,
  };
}
