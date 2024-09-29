import { AccountInfo, InteractionRequiredAuthError } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";

interface UseUserResult {
  user: AccountInfo | undefined;
  userId: string | undefined;
  isAdmin: boolean | undefined;
  name: string | undefined;
  bearerToken: string | undefined;
  isLoading: boolean;
}

/**
 * Custom hook to get the user's account information.
 * @returns {UseUserResult} Contains the user's account information.
 */
export default function useUser(): UseUserResult {
  const { accounts, instance } = useMsal();
  const [bearerToken, setBearerToken] = useState<string | undefined>(undefined);
  const user = accounts[0];
  const name = user?.name;
  const userId = user?.localAccountId;
  const isAdmin =
    user?.idTokenClaims?.roles?.includes("Innovation.Admin") ?? false;
  const isLoading = !user;

  useEffect(() => {
    async function acquireToken() {
      if (!user) return;

      const tokenRequest = {
        scopes: ["User.Read", "openid", "profile"],
        account: user,
      };

      try {
        const response = await instance.acquireTokenSilent(tokenRequest);
        setBearerToken(response.idToken);
      } catch (error) {
        if (error instanceof InteractionRequiredAuthError) {
          await instance.acquireTokenRedirect(tokenRequest);
        }
      }
    }

    acquireToken();
  }, [instance, user]);

  return { user, userId, isAdmin, name, bearerToken, isLoading };
}
