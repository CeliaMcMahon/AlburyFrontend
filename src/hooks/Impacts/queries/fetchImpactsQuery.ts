import { API_URL } from "../../../Constants";
import { Impact } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";

/**
 * Fetches the Impact data from the API using the requestHelper.
 *
 * @param token The Bearer token for authorization.
 * @returns {Promise<Impact[]>} A promise that resolves to an array of Impact documents.
 */
export const fetchImpactQuery = async (token: string): Promise<Impact[]> => {
  // Use the requestHelper function to fetch clusters with authorization
  const response = await requestHelper<null, Impact[]>(
    `${API_URL}/impacts`,
    "GET",
    null,
    token
  );

  return response;
};
