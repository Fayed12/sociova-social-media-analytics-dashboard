// local
import AuthContext from "../context/auth/createUser";

// react
import { useContext } from "react";

function useUserDetails() {
    const {userDetails, setUserDetails} = useContext(AuthContext);

    return {userDetails, setUserDetails};
}

export default useUserDetails;