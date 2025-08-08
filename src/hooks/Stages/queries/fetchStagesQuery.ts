import { API_URL } from "../../../Constants";
import { Stage } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";

/**
 * Fetches the Stage data from the API using the requestHelper.
 *
 * @param token The Bearer token for authorization.
 * @returns {Promise<Stage[]>} A promise that resolves to an array of Stage documents.
 */
export const fetchStageQuery = async (token: string): Promise<Stage[]> => {
  // Use the requestHelper function to fetch stages with authorization
  const response = await requestHelper<null, Stage[]>(
    `${API_URL}/stages`,
    "GET",
    null,
    token
  );

  return response;
};
