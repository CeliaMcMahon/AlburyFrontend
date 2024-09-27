import { GraphUser } from "../../../types";

/**
 * Fetches all users from the Microsoft Graph API.
 * This function makes a request to the Graph API to retrieve all users in the directory.
 *
 * @param {string} token - The Microsoft Graph API token.
 * @returns {Promise<Array<{ id: string; userPrincipalName: string; displayName: string }>>}
 * A promise that resolves to an array of user objects, each containing an ID and the displayName/userName (email).
 */
export const fetchAllUsersQuery = async (token: string) => {
    const response = await fetch("https://graph.microsoft.com/v1.0/users", {
      headers: {
        Authorization: `Bearer ${token}`, // Include the authorization token in the request header
      },
    });
  
    // Throw an error if the response is not OK (e.g., 401 or 403)
    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.statusText}`);
    }
  
    const data = await response.json(); // Parse the JSON response from the API
    console.log("Options for select:", data.value.map((user: GraphUser) => ({
      id: user.id, 
      displayName: user.displayName,
      mail: user.mail, 
    })));
    return data.value.map((user: GraphUser) => {
      console.log(user.displayName);
      return {
        id: user.id,
        displayName: user.displayName, // The user's display name
        mail: user.mail, // The user's email address
      };
    });
  };
  