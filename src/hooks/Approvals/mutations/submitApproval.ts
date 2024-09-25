import { Approval } from "../../../types";

/**
 * Submits a approval to the API.
 * @param {Object} params - The parameters required to submit an approval.
 * @param {string} params.ideaId - The ID of the idea being approved.
 * @param {string} params.userId - The ID of the user giving the approval.
 * @returns {Promise<Approval>} A promise that resolves to the updated approval result.
 */
export const submitApproval = async ({
  ideaId,
  userId,
}: {
  ideaId: string;
  userId: string;
}): Promise<Approval> => {
  const response = await fetch(`/api/ideas/${ideaId}/approval`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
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
