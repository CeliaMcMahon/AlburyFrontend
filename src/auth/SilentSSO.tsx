import { useMsal } from "@azure/msal-react";
import { useEffect } from "react";

const Domain = "@CharlesSturtUniversity668.onmicrosoft.com";

/**
 *  Silent SSO component that attempts to silently sign in the user. Falls back to interactive login if silent SSO fails.
 */
export default function SilentSSO() {
  const { instance, accounts } = useMsal();

  useEffect(() => {
    const loginWithSSO = async () => {
      const filteredAccounts = accounts.filter((account) =>
        account.username.endsWith(Domain)
      );

      // If we found an accounts matching the domain, attempt silent SSO
      if (filteredAccounts.length > 0) {
        const loginHint = filteredAccounts[0].username;

        try {
          await instance.ssoSilent({
            scopes: ["User.Read"],
            loginHint: loginHint,
            extraQueryParameters: {
              domain_hint: "organizations",
            },
          });
        } catch (error) {
          // Silent SSO failed, fallback to interactive login
          instance.loginRedirect({
            scopes: ["User.Read"],
            loginHint: loginHint,
            extraQueryParameters: {
              domain_hint: "organizations",
            },
          });
        }
      } else {
        // If no matching account is found, initiate an interactive login
        instance.loginRedirect({
          scopes: ["User.Read"],
          extraQueryParameters: {
            domain_hint: "organizations",
          },
        });
      }
    };

    loginWithSSO();
  }, [instance, accounts]);

  return <div>Redirecting...</div>;
}
