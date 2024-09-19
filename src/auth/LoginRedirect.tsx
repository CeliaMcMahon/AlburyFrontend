import { useMsal } from "@azure/msal-react";
import { useEffect } from "react";

export default function LoginRedirect() {
  const { instance } = useMsal();
  useEffect(() => {
    instance.loginRedirect();
  });
  return <div>Redirecting...</div>;
}
