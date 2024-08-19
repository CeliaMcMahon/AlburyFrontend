import { Idea } from "../../../types";

/**
 * Props for the fetchIdeasQuery function.
 */
interface FetchIdeasQueryProps {
  pageParam: number | null;
}

/**
 * Result type of the fetchIdeasQuery function.
 */
interface FetchIdeasQueryResult {
  ideas: Idea[];
  nextPage: null | number;
}

/**
 * @param {FetchIdeasQueryProps} props - The function props.
 * @returns {Promise<FetchIdeasQueryResult>} A promise that resolves to an object containing the fetched ideas and the next page number.
 */
export const fetchIdeasQuery = async ({
  pageParam = null,
}: FetchIdeasQueryProps): Promise<FetchIdeasQueryResult> => {
  const response = await fetch("api/ideas?page=" + (pageParam ?? 0));
  const json = await response.json();
  return { ideas: json, nextPage: null };
};
