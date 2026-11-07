import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";



export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context


    const handleLogin = async ({ email, password, captchaToken }) => {
        setLoading(true)
        try {
            const data = await login({ email, password, captchaToken })
            setUser(data.user)
            return true;
             alert(response.data.message)
        } catch (err) {
            alert(err.response.data.message);
            return false;
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password,captchaToken }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password, captchaToken })
            alert(data.message)
            setUser(data.user)
            return true;
            return true;
        } catch (err) {
            alert(err?.data?.message);
            return false;
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            const data = await logout()
            setUser(null)
        } catch (err) {

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const getAndSetUser = async () => {
            try {

                const data = await getMe()
                setUser(data.user)
            } catch (err) { } finally {
                setLoading(false)
            }
        }

        getAndSetUser()

    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}