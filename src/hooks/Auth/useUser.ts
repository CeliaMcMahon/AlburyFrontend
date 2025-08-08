import { AccountInfo, InteractionRequiredAuthError } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";
import { useState } from "react";
import { ADMIN_GROUP_ID } from "../../Constants";

interface UseUserResult {
  user: AccountInfo | undefined;
  userId: string | undefined;
  isAdmin: boolean | undefined;
  name: string | undefined;
  getToken: () => Promise<string | undefined>;
  isLoading: boolean;
}

/**
 * Custom hook to get the user's account information.
 * @returns {UseUserResult} Contains the user's account information.
 */
export default function useUser(): UseUserResult {
  const { accounts, instance } = useMsal();
  const [bearerToken, setBearerToken] = useState<string | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);

  const user = accounts[0];
  const name = user?.name;
  const userId = user?.localAccountId;
  const isLoading = !user;

  async function getToken(): Promise<string | undefined> {
    if (!user) return;

    const tokenRequest = {
      scopes: ["User.Read", "openid", "profile"],
      account: user,
    };

      try {
        const response = await instance.acquireTokenSilent(tokenRequest);
        setBearerToken(response.idToken);

        const payload = JSON.parse(atob(response.idToken.split(".")[1]));

        const hasAdminGroup =
          Array.isArray(payload.groups) &&
          payload.groups.includes(ADMIN_GROUP_ID);

        setIsAdmin(hasAdminGroup);
      } catch (error) {
        if (error instanceof InteractionRequiredAuthError) {
          await instance.acquireTokenRedirect(tokenRequest);
        } else {
          console.error("Token acquisition error", error);
        }
      }
    }

  return { user, userId, isAdmin, name, isLoading, getToken };
}
