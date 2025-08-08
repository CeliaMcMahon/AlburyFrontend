import { API_URL } from "../../../Constants";

/**
 * @param {object} params - The parameters for deleting an idea.
 * @param {string} params.ideaId - The ID of the idea to delete.
 * @param {string} params.token - The Bearer token for authorization.
 * @returns {Promise<boolean>} A promise that resolves to true if the idea was successfully deleted, or throws an error otherwise.
 */
export const deleteIdeaMutation = async ({
  ideaId,
  token,
}: {
  ideaId: string;
  token: string;
}): Promise<boolean> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}`, {
    method: "DELETE",
    headers: {
      "x-Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete idea with ID: ${ideaId}`);
  }

  return true;
};
