import { Toward2050 } from "../../../types";

/**
 * Fetches the Toward2050 data from the API.
 * @returns {Promise<Toward2050[]>} A promise that resolves to an array of Toward2050 documents.
 */
export const fetchToward2050Query = async (): Promise<Toward2050[]> => {
  const response = await fetch("/api/toward2050s");
  const json = await response.json();
  return json;
};
