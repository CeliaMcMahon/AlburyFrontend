import { InnovationType } from "../../../types";

/**
 * Fetches the InnovationType data from the API.
 * @returns {Promise<InnovationType[]>} A promise that resolves to an array of InnovationType documents.
 */
export const fetchInnovationTypeQuery = async (): Promise<InnovationType[]> => {
  const response = await fetch("/api/innovationType");
  const json = await response.json();
  return json;
};
