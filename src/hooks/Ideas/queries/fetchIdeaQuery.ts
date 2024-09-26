import { Idea } from "../../../types";

/**
 * Result type of the fetchIdeaQuery function.
 */
interface FetchIdeaQueryResult {
  idea: Idea;
}

/**
 * @returns {Promise<FetchIdeaQueryResult>} A promise that resolves to an object containing the fetched idea.
 */
export const fetchIdeaQuery = async ({
  queryKey,
}: {
  queryKey: [string, string];
}): Promise<FetchIdeaQueryResult> => {
  const [, ideaId] = queryKey; // Extract ideaId from queryKey
  const response = await fetch("/api/ideas/" + ideaId);
  const json = await response.json();

  // check for errors
  if (!response.ok) {
    throw new Error("Failed to fetch idea");
  }

  return { idea: json };
};
