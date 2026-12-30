import { useState } from "react";
import { UserContext } from "./UserContext";

// Manage user information across the application.
export const UserProvider = ({children}) => {
    // Store registered users in an array.
    const [registeredUsers, setRegisteredUsers] = useState([]);
    // No user is logged in initially.
    const [user, setUser] = useState(null);
    // Share the user information with all child components.
    return (
        <UserContext.Provider value={{ user, setUser, registeredUsers, setRegisteredUsers }}>
            {children}
        </UserContext.Provider>
    );
}