import { Approval } from "../../../types";
import { API_URL } from "../../../Constants";

/**
 * Submits an approval to the API with authorization.
 *
 * @param {Object} params - The parameters required to submit an approval.
 * @param {string} params.ideaId - The ID of the idea being approved.
 * @param {string} params.userId - The ID of the user giving the approval.
 * @param {string} params.token - The Bearer token for authorization.
 * @returns {Promise<Approval>} A promise that resolves to the updated approval result.
 */
export const submitApproval = async ({
  ideaId,
  userId,
  token,
}: {
  ideaId: string;
  userId: string;
  token: string;
}): Promise<Approval> => {
  const response = await fetch(`${API_URL}/ideas/${ideaId}/approval`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({
      ideaId,
      userId,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit approval.");
  }

  const json = await response.json();
  return json;
};
