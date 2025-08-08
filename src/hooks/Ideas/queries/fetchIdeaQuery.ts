import { API_URL } from "../../../Constants";
import { Idea } from "../../../types";

/**
 * Result type of the fetchIdeaQuery function.
 */
interface FetchIdeaQueryResult {
  idea: Idea;
}

/**
 * Fetches an idea from the API using the provided ideaId and token.
 *
 * @param queryKey The queryKey array, with the second element being the ideaId.
 * @param token The Bearer token for authorization.
 * @returns {Promise<FetchIdeaQueryResult>} A promise that resolves to an object containing the fetched idea.
 */
export const fetchIdeaQuery = async ({
  queryKey,
  token,
}: {
  queryKey: [string, string];
  token: string;
}): Promise<FetchIdeaQueryResult> => {
  const [, ideaId] = queryKey; // Extract ideaId from queryKey

  // Fetch the idea with authorization using the provided token
  const response = await fetch(`${API_URL}/ideas/${ideaId}`, {
    headers: {
      "x-Authorization": `Bearer ${token}`,
    },
  });
  const json = await response.json();

  // Check for errors
  if (!response.ok) {
    throw new Error("Failed to fetch idea");
  }

  return { idea: json };
};
