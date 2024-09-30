import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "./components/Pages/Layout/Layout.tsx";
import Idea from "./components/Pages/Idea/Idea.tsx";
import Ideas from "./components/Pages/Ideas/Ideas.tsx";
import SubmitAnIdeaForm from "./components/FormComponents/SubmitAnIdea/SubmitAnIdea.tsx";
import ViewError from "./components/ViewError/ViewError.tsx";
const LazyLoadHelp = React.lazy(
  () => import("./components/Pages/Help/Help.tsx")
);
import { msalConfig } from "./auth/authConfig.ts";
import {
  AuthenticatedTemplate,
  MsalProvider,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import SilentSSO from "./auth/SilentSSO.tsx";
import { Configuration, PublicClientApplication } from "@azure/msal-browser";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ErrorBoundary } from "react-error-boundary";

// Create a client
const queryClient = new QueryClient();
const msalInstance = new PublicClientApplication(msalConfig as Configuration);
await msalInstance.initialize();
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MsalProvider instance={msalInstance}>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
        <BrowserRouter>
          <ErrorBoundary
            FallbackComponent={({ error }) => {
              return (
                <div>
                  <Navigate to={`/error/${error}`} replace />
                </div>
              );
            }}
          >
            {/* ToastContainer should be placed here to make it globally accessible */}
            <ToastContainer style={{ width: "auto" }} />

            {/* set up the initial route to app on * and / */}
            <AuthenticatedTemplate>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<App />} />
                  <Route
                    path="help"
                    element={
                      <Suspense
                        fallback={
                          <div className="flex items-center justify-center w-full h-full">
                            Loading...
                          </div>
                        }
                      >
                        <LazyLoadHelp />
                      </Suspense>
                    }
                  />
                  <Route path="idea/:id" index element={<Idea />} />
                  <Route path="/404" element={<ViewError />} />
                  <Route path="/error/:errorCode" element={<ViewError />} />

                  <Route path="*" element={<Ideas />} />
                </Route>
                <Route path="submitIdea" index element={<SubmitAnIdeaForm />} />
              </Routes>
            </AuthenticatedTemplate>
            <UnauthenticatedTemplate>
              <SilentSSO />
            </UnauthenticatedTemplate>
          </ErrorBoundary>
        </BrowserRouter>
      </QueryClientProvider>
    </MsalProvider>
  </React.StrictMode>
);
