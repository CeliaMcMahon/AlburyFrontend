import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "./components/Pages/Layout/Layout.tsx";
import { Configuration, PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "./auth/authConfig.ts";
import {
  AuthenticatedTemplate,
  MsalProvider,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import LoginRedirect from "./auth/LoginRedirect.tsx";

const msalInstance = new PublicClientApplication(msalConfig as Configuration);
await msalInstance.initialize();

// Create a client
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MsalProvider instance={msalInstance}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {/* set up the initial route to app on * and / */}
          <AuthenticatedTemplate>
            <Routes>
              <Route path="*" element={<Layout />}>
                <Route index element={<App />} />
              </Route>
            </Routes>
          </AuthenticatedTemplate>
          <UnauthenticatedTemplate>
            <LoginRedirect />
          </UnauthenticatedTemplate>
        </BrowserRouter>
      </QueryClientProvider>
    </MsalProvider>
  </React.StrictMode>
);
