// local
import AuthContext from "./createUser";

// react
import { useState } from "react";

function UserProvider({ children }) {
    const [userDetails, setUserDetails] = useState(JSON.parse(localStorage.getItem("userDetails")) || null)

    return (
        <AuthContext.Provider value={{ userDetails, setUserDetails }}>
            {children}
        </AuthContext.Provider>
    );
}

export default UserProvider;