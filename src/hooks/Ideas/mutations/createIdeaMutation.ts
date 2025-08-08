import { API_URL } from "../../../Constants";
import { Idea } from "../../../types";
import { CreateIdeaInput } from "../usecreateIdea";

/**
 * Submits an idea to the API with authorization.
 *
 * @param {CreateIdeaInput} ideaInput - The idea object containing details such as userId and content.
 * @param {string} token - The Bearer token for authorization.
 * @returns {Promise<Idea>} A promise that resolves to the created idea result.
 */
export const createIdeaMutation = async (
  ideaInput: CreateIdeaInput,
  token: string
): Promise<Idea> => {
  const response = await fetch(`${API_URL}/ideas/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(ideaInput), // Directly use ideaInput
  });

  if (!response.ok) {
    throw new Error("Failed to submit idea");
  }

  const json: Idea = await response.json();
  return json;
};
