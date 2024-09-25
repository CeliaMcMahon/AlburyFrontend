import { useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";
import useUser from "./useUser";

export const useGraphToken = () => {
  const { instance } = useMsal();
  const { user } = useUser();
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    const getToken = async () => {
      try {
        const tokenRequest = {
          account: user,
          scopes: ["https://graph.microsoft.com/.default"],
        };

        const response = await instance.acquireTokenSilent(tokenRequest);
        setToken(response.accessToken);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setIsLoading(false);
      }
    };

    getToken();
  }, [instance, user]);

  return { token, error, isLoading };
};
