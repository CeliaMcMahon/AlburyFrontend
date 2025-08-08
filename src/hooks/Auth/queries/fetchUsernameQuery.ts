/**
 * Fetch the username of the user
 * @param token Microsoft Graph API token.
 * @param userId The ID of the user to fetch the username for.
 * @returns {Promise<string>} A promise that resolves to the username of the user.
 */
export const fetchUsernameQuery = async (token: string, userId: string) => {
  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${userId}`,
    {
      headers: {
        "x-Authorization": `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch user data: ${response.statusText}`);
  }

  const data = await response.json();
  return data.displayName;
};
