import { SuccessPillar } from "../../../types";

/**
 * Fetches the SuccessPillar data from the API.
 * @returns {Promise<SuccessPillar[]>} A promise that resolves to an array of SuccessPillar documents.
 */
export const fetchSuccessPillarQuery = async (): Promise<SuccessPillar[]> => {
  const response = await fetch("/api/successPillars");
  const json = await response.json();
  return json;
};
