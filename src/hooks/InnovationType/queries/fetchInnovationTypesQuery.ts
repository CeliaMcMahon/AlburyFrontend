import { API_URL } from "../../../Constants";
import { InnovationType } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";

/**
 * Fetches the InnovationType data from the API using the requestHelper.
 *
 * @param token The Bearer token for authorization.
 * @returns {Promise<InnovationType[]>} A promise that resolves to an array of InnovationType documents.
 */
export const fetchInnovationTypeQuery = async (
  token: string
): Promise<InnovationType[]> => {
  // Use the requestHelper function to fetch innovationTypes with authorization
  const response = await requestHelper<null, InnovationType[]>(
    `${API_URL}/innovationTypes`,
    "GET",
    null,
    token
  );

  return response;
};
