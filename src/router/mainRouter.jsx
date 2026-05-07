/* eslint-disable react-refresh/only-export-components */
// local
import SuspenseComponent from "./suspense";
import ProtectUserAuth from "./protectUserAuth";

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
const LoginPage = lazy(() => import("../pages/login-Page/loginPage"))
const MainDashboard = lazy(() => import("../layouts/mainDashboard"))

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
                path: "offline",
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
                path: "login",
                element: (
                    <SuspenseComponent>
                        <LoginPage />
                    </SuspenseComponent>
                ),
                errorElement: (
                    <SuspenseComponent>
                        <ErrorPage />
                    </SuspenseComponent>
                ),
            },
            {
                path: "dashboard",
                element: (
                    <ProtectUserAuth>
                        <SuspenseComponent>
                            <MainDashboard />
                        </SuspenseComponent>
                    </ProtectUserAuth>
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
