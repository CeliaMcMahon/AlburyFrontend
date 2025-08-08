import { API_URL } from "../../../Constants";

/**
 * Deletes a comment to the API with authorization.
 *
 * @param {Object} params - The parameters required to delete a comment.
 * @param {string} params.ideaId - The ID of the idea being commented on.
 * @param {string} params.userId - The ID of the user making the comment.
 * @param {string} params.content - The content of the comment.
 * @param {string} params.token - The Bearer token for authorization.
 * @returns {Promise<Comment>} A promise that resolves to the updated comment result.
 */
export const deleteComment = async ({
  commentId,
  ideaId,

  token,
}: {
  ideaId: string;
  commentId: string;
  token: string;
}): Promise<void> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}/comment/${commentId}`, {
    method: "delete",
    headers: {
      "Content-Type": "application/json",
      "x-Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ ideaId, commentId }),
  });

  if (!response.ok) {
    throw new Error("Failed to delete comment.");
  }
};
