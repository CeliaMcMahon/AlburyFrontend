import { Impact } from "../../../types";

/**
 * Fetches the Impact data from the API.
 * @returns {Promise<Impact[]>} A promise that resolves to an array of Impact documents.
 */
export const fetchImpactQuery = async (): Promise<Impact[]> => {
  const response = await fetch("/api/impacts");
  const json = await response.json();
  return json;
};
