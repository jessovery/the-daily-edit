import { useState } from "react";
import { UserContext } from "./UserContext";

// Manage user information across the application.
export const UserProvider = ({children}) => {
    // No user is logged in initially.
    const [user, setUser] = useState(null);
    // Share the user information with all child components.
    return (
        <UserContext.Provider value={{ user, setUser}}>
            {children}
        </UserContext.Provider>
    );
}