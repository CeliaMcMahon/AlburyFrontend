import { API_URL } from "../../../Constants";
import { Toward2050 } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";

/**
 * Fetches the Toward2050 data from the API using the requestHelper.
 *
 * @param token The Bearer token for authorization.
 * @returns {Promise<Toward2050[]>} A promise that resolves to an array of Toward2050 documents.
 */
export const fetchToward2050Query = async (
  token: string
): Promise<Toward2050[]> => {
  // Use the requestHelper function to fetch toward2050s with authorization
  const response = await requestHelper<null, Toward2050[]>(
    `${API_URL}/toward2050s`,
    "GET",
    null,
    token
  );

  return response;
};
