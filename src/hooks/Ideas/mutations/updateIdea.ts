import { API_URL } from "../../../Constants";
import { Idea } from "../../../types";

/**
 * @param {string} ideaId - The ID of the idea to update.
 * @param {Partial<Idea>} updatedIdea - The object with the updated idea properties.
 * @param {string} token - The Bearer token for authorization.
 * @returns {Promise<Idea>} A promise that resolves to the updated idea data.
 */
export const updateIdeaMutation = async ({
  ideaId,
  updatedIdea,
  token,
}: {
  ideaId: string;
  updatedIdea: Partial<Idea>;
  token: string;
}): Promise<Idea> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updatedIdea),
  });

  if (!response.ok) {
    throw new Error(`Failed to update idea with ID: ${ideaId}`);
  }

  const updatedIdeaData = await response.json();
  return updatedIdeaData;
};
