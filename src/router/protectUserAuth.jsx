// local
import useUserDetails from "../hooks/useUserDetails";

// react router
import { Navigate } from "react-router";

function ProtectUserAuth({ children }) {
    const { userDetails } = useUserDetails();

    if (userDetails) {
        return children;
    } else {
        return <Navigate to="/login" replace />;
    }
}

export default ProtectUserAuth;