import { useCallback, useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.js";
import { login, register, logout, getMe } from "../services/auth.api";



export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading, initialLoading, setInitialLoading } = context


    const handleLogin = useCallback(async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return true;
        } catch (err) {
            alert(err?.response?.data?.message || "Unable to log in");
            return false;
        } finally {
            setLoading(false)
        }
    }, [setLoading, setUser])

    const handleRegister = useCallback(async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            alert(data.message)
            setUser(data.user)
            return true;
        } catch (err) {
            alert(err?.response?.data?.message || "Unable to register");
            return false;
        } finally {
            setLoading(false)
        }
    }, [setLoading, setUser])

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                if (data?.user) {
                    setUser(data.user)
                }
            } catch {
                setUser(null)
            } finally {
                setLoading(false)
                setInitialLoading(false)
            }
        }

        getAndSetUser()
    }, [setLoading, setInitialLoading, setUser])

    return { user, loading, initialLoading, handleRegister, handleLogin, handleLogout }
}