// local
import SuspenseComponent from "./suspense";

// react router
import { createBrowserRouter } from "react-router";

// react 
import { lazy } from "react";

// normal imports
import ErrorPage from "../pages/error-page/errorPage";
import OfflinePage from "../pages/offline-page/offlinePage";

// pages
const LandingPage = lazy(() => import("../pages/landing-page/landingPage"))
const App = lazy(() => import("../App"))

// router
const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <SuspenseComponent>
                <App />
            </SuspenseComponent>
        ),
        errorElement: (
            <SuspenseComponent>
                <ErrorPage />
            </SuspenseComponent>
        ),
        children: [
            {
                index: true,
                element: (
                    <SuspenseComponent>
                        <LandingPage />
                    </SuspenseComponent>
                ),
                errorElement: (
                    <SuspenseComponent>
                        <ErrorPage />
                    </SuspenseComponent>
                ),
            },
            {
                path: "/offline",
                element: (
                    <SuspenseComponent>
                        <OfflinePage />
                    </SuspenseComponent>
                ),
                errorElement: (
                    <SuspenseComponent>
                        <ErrorPage />
                    </SuspenseComponent>
                ),
            },
            {
                path: "*",
                element: (
                    <SuspenseComponent>
                        <ErrorPage />
                    </SuspenseComponent>
                ),
            },
        ]
    }
]);

export default router;
