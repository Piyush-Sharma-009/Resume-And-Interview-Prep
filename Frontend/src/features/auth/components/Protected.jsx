import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'
import CircularProgress from "../../utils/CircularProgress";

const Protected = ({children}) => {
    const { loading,initialLoading,user } = useAuth()


    if(initialLoading){
        return (
            <main>
                <CircularProgress
                    size={56}
                    strokeWidth={5}
                    color="#10b981"
                    message="The app may take a little longer to open after a period of inactivity. Thanks for waiting."
                />
            </main>
        )
    }

    if(loading){
        return (
            <main>
                <CircularProgress
                    size={56}
                    strokeWidth={5}
                    color="#10b981"
                />
            </main>
        )
    }

    if(!user){
        return <Navigate to={'/login'} />
    }
    
    return children
}

export default Protected