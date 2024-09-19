import { Comment } from "../../../types";

/**
 * Submits a comment to the API.
 * @param {Object} params - The parameters required to submit a comment.
 * @param {string} params.ideaId - The ID of the idea being commentd on.
 * @param {string} params.userId - The ID of the user casting the comment.
 * @param {string} params.content - The content of the comment.
 * @param {Date} params.createdAt - The date and time the comment was created.
 * @returns {Promise<Comment>} A promise that resolves to the updated comment result.
 */
export const submitComment = async ({
  ideaId,
  userId,
  content,
  createdAt,
}: {
  ideaId: string;
  userId: string;
  content: string;
  createdAt: Date;
}): Promise<Comment> => {
  const response = await fetch(`/api/ideas/${ideaId}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ideaId,
      userId,
      content,
      createdAt,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit comment");
  }

  const json = await response.json();
  return json;
};
