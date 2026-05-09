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
const OverviewPage = lazy(() => import("../pages/dashboard-layout/overview-page/overviewPage"))
const InsightsPage = lazy(() => import("../pages/dashboard-layout/insights-page/insightsPage"))
const ContentPage = lazy(() => import("../pages/dashboard-layout/content-page/contentPage"))
const AudiencePage = lazy(() => import("../pages/dashboard-layout/audience-page/audiencePage"))
const AnalyticsPage = lazy(() => import("../pages/dashboard-layout/analytics-page/analyticsPage"))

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
                children: [
                    {
                        index: true,
                        element: (
                            <SuspenseComponent>
                                <OverviewPage />
                            </SuspenseComponent>
                        ),
                    },
                    {
                        path: "overview",
                        element: (
                            <SuspenseComponent>
                                <OverviewPage />
                            </SuspenseComponent>
                        ),
                    },
                    {
                        path: "insights",
                        element: (
                            <SuspenseComponent>
                                <InsightsPage />
                            </SuspenseComponent>
                        ),
                    },
                    {
                        path: "content",
                        element: (
                            <SuspenseComponent>
                                <ContentPage />
                            </SuspenseComponent>
                        ),
                    },
                    {
                        path: "audience",
                        element: (
                            <SuspenseComponent>
                                <AudiencePage />
                            </SuspenseComponent>
                        ),
                    },
                    {
                        path: "analytics",
                        element: (
                            <SuspenseComponent>
                                <AnalyticsPage />
                            </SuspenseComponent>
                        ),
                    },
                ],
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
