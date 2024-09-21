import { Stage } from "../../../types";

/**
 * Fetches the Stage data from the API.
 * @returns {Promise<Stage[]>} A promise that resolves to an array of Stage documents.
 */
export const fetchStageQuery = async (): Promise<Stage[]> => {
  const response = await fetch("/api/stages");
  const json = await response.json();
  return json;
};
