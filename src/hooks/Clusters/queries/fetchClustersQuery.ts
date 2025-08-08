import { Cluster } from "../../../types";
import { requestHelper } from "../../../utils/requestHelper";
import { API_URL } from "../../../Constants";

/**
 * Fetches the Cluster data from the API using the requestHelper.
 * 
 * @param token The Bearer token for authorization.
 * @returns {Promise<Cluster[]>} A promise that resolves to an array of Cluster documents.
 */
export const fetchClusterQuery = async (token: string): Promise<Cluster[]> => {
  // Use the requestHelper function to fetch clusters with authorization
  const response = await requestHelper<null, Cluster[]>(
    `${API_URL}/clusters`,
    "GET",
    null,
    token
  );

  return response;
};
