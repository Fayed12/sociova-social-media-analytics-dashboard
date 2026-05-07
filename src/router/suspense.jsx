// components/SuspenseComponent.jsx

import { Suspense, lazy } from "react";

const LoadingPage = lazy(() => import("../pages/loading-page/loadingPage"));

export default function SuspenseComponent({ children }) {
    return (
        <Suspense fallback={<LoadingPage />}>
            {children}
        </Suspense>
    );
}