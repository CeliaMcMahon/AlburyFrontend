import { Cluster } from "../../../types";

/**
 * Fetches the Cluster data from the API.
 * @returns {Promise<Cluster[]>} A promise that resolves to an array of Cluster documents.
 */
export const fetchClusterQuery = async (): Promise<Cluster[]> => {
  const response = await fetch("/api/clusters");
  const json = await response.json();
  return json;
};
