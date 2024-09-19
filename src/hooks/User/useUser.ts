import { useMsal } from "@azure/msal-react";

export default function useUser() {
  const { accounts } = useMsal();
  const user = accounts[0];
  const name = user?.name;
  const userId = user?.localAccountId;
  const bearerToken = user?.idToken;
  const isAdmin = user?.idTokenClaims?.roles?.includes("Innovation.Admin");
  return { user, userId, isAdmin, name, bearerToken };
}
