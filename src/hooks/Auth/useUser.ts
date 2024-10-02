import { AccountInfo, InteractionRequiredAuthError } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";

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
  const user = accounts[0];
  const name = user?.name;
  const userId = user?.localAccountId;
  const isAdmin =
    user?.idTokenClaims?.roles?.includes("Innovation.Admin") ?? false;
  const isLoading = !user;

  async function getToken(): Promise<string | undefined> {
    if (!user) return;

    const tokenRequest = {
      scopes: ["User.Read", "openid", "profile"],
      account: user,
    };

    try {
      const response = await instance.acquireTokenSilent(tokenRequest);
      return response.idToken;
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        await instance.acquireTokenRedirect(tokenRequest);
      }
    }
  }

  return { user, userId, isAdmin, name, isLoading, getToken };
}
