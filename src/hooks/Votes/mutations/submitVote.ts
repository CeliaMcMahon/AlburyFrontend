import { API_URL } from "../../../Constants";
import { Vote } from "../../../types";

/**
 * Submits a vote to the API.
 * @param {Object} params - The parameters required to submit a vote.
 * @param {string} params.ideaId - The ID of the idea being voted on.
 * @param {string} params.userId - The ID of the user casting the vote.
 * @param {number} params.voteStatus - The vote status (1 for thumbs up, -1 for thumbs down, 0 for reset).
 * @param {string} params.token - The Bearer token for authorization.
 * @returns {Promise<Vote>} A promise that resolves to the updated vote result.
 */
export const submitVote = async ({
  ideaId,
  userId,
  voteStatus,
  token,
}: {
  ideaId: string;
  userId: string;
  voteStatus: number;
  token: string;
}): Promise<Vote> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}/vote`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({
      ideaId,
      userId,
      voteStatus,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit vote");
  }

  const json = await response.json();
  return json;
};
