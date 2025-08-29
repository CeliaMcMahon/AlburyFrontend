import { GraphDirectoryObject, GraphUser } from "../../../types";
import { ALL_STAFF_GROUP_ID } from "../../../Constants";

/**
 * Fetches all users listed in the All_FTE_AlburyCity_People Group from the Microsoft Graph API.
 * This function makes a request to the Graph API to retrieve all users in the group.
 *
 * @param {string} token - The Microsoft Graph API token.
 * @returns {Promise<GraphUser[]>}
 * A promise that resolves to an array of user objects, each containing an ID, displayName, and mail.
 */
export const fetchAllStaffGroupUsersQuery = async (
  token: string
): Promise<GraphUser[]> => {
  let allMembers: GraphDirectoryObject[] = [];
  let url:
    | string
    | null = `https://graph.microsoft.com/v1.0/groups/${ALL_STAFF_GROUP_ID}/members?$top=999`;

  while (url) {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`, // Include the authorization token in the request header
      },
    });
    // Throw an error if the response is not OK (e.g., 401 or 403)
    if (!response.ok) {
      throw new Error(`Failed to fetch group users: ${response.statusText}`);
    }

    const data = await response.json();
    allMembers = [...allMembers, ...(data.value as GraphDirectoryObject[])];
    url = data["@odata.nextLink"] ?? null; // follow pagination if present
  }

  const users = allMembers
    .filter((m) => m["@odata.type"] === "#microsoft.graph.user")
    .map((user) => ({
      id: user.id,
      displayName: user.displayName ?? "",
      mail: user.mail ?? "",
    }))
    .sort((a, b) =>
      a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
    );

  console.log(`Fetched ${users.length} users from group ${ALL_STAFF_GROUP_ID}`);

  return users as GraphUser[];
};
