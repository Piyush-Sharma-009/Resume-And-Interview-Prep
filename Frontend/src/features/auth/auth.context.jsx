import { useState } from "react";
import { AuthContext } from "./auth.context.js";


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [initialLoading, setInitialLoading] = useState(true)

    


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading,initialLoading,setInitialLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}