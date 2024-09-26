import { Idea } from "../../../types";
import { CreateIdeaInput } from "../usecreateIdea";

/**
 * Submits an idea to the API.
 * @param {CreateIdeaInput} ideaInput - The idea object containing details such as userId and content.
 * @returns {Promise<Idea>} A promise that resolves to the created idea result.
 */
export const createIdeaMutation = async (
  ideaInput: CreateIdeaInput
): Promise<Idea> => {
  const response = await fetch(`/api/ideas/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ideaInput), // Directly use ideaInput
  });

  if (!response.ok) {
    throw new Error("Failed to submit idea");
  }

  const json: Idea = await response.json();
  return json;
};
