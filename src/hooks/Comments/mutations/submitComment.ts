import { Comment } from "../../../types";
import { API_URL } from "../../../Constants";

/**
 * Submits a comment to the API with authorization.
 *
 * @param {Object} params - The parameters required to submit a comment.
 * @param {string} params.ideaId - The ID of the idea being commented on.
 * @param {string} params.userId - The ID of the user making the comment.
 * @param {string} params.content - The content of the comment.
 * @param {string} params.token - The Bearer token for authorization.
 * @returns {Promise<Comment>} A promise that resolves to the updated comment result.
 */
export const submitComment = async ({
  ideaId,
  userId,
  content,
  token,
}: {
  ideaId: string;
  userId: string;
  content: string;
  token: string;
}): Promise<Comment> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({
      ideaId,
      userId,
      content,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit comment.");
  }

  const json = await response.json();
  return json;
};
