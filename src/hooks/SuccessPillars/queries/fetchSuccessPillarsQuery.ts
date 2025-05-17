import { API_URL } from "../../../Constants";
import { SuccessPillar } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";

/**
 * Fetches the SuccessPillar data from the API using the requestHelper.
 *
 * @param token The Bearer token for authorization.
 * @returns {Promise<SuccessPillar[]>} A promise that resolves to an array of SuccessPillar documents.
 */
export const fetchSuccessPillarQuery = async (
  token: string
): Promise<SuccessPillar[]> => {
  // Use the requestHelper function to fetch successPillars with authorization
  const response = await requestHelper<null, SuccessPillar[]>(
    `${API_URL}/successPillars`,
    "GET",
    null,
    token
  );

  return response;
};
