import { API_URL } from "../../../Constants";
import { Idea } from "../../../types";

/**
 * Props for the fetchIdeasQuery function.
 */
interface FetchIdeasQueryProps {
  pageParam: number | null;
  token: string; // Add token to props
}

/**
 * Result type of the fetchIdeasQuery function.
 */
interface FetchIdeasQueryResult {
  ideas: Idea[];
  nextPage: null | number;
}

/**
 * Fetches ideas from the API with pagination and authorization.
 *
 * @param {FetchIdeasQueryProps} props - The function props.
 * @returns {Promise<FetchIdeasQueryResult>} A promise that resolves to an object containing the fetched ideas and the next page number.
 */
export const fetchIdeasQuery = async ({
  pageParam = 0,
  token,
}: FetchIdeasQueryProps): Promise<FetchIdeasQueryResult> => {
  const response = await fetch(`${API_URL}/ideas?page=${pageParam}`, {
    headers: {
      "x-Authorization": `Bearer ${token}`,
    },
  });
  const json = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch ideas");
  }

  return { ideas: json, nextPage: null }; // Modify to return nextPage when backend supports it
};
