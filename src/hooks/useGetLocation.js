// react router
import { useLocation } from "react-router";

function useGetLocation() {
    const location = useLocation();
    switch (location.pathname) {
        case "/dashboard":
            return "Overview";
        case "/dashboard/overview":
            return "Overview";
        case "/dashboard/insights":
            return "Insights";
        case "/dashboard/content":
            return "Content";
        case "/dashboard/audience":
            return "Audience";
        case "/dashboard/analytics":
            return "Analytics";
        default:
            return "Overview";
    }
}

export default useGetLocation;