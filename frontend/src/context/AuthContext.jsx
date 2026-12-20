import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import api from '../api/axios';


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

      checkAuth()

    }, [])
    

    async function checkAuth() {

        try {
            const res = await api.get("/auth/me");

            setUser(res.data.user)
        } catch (error) {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    async function logout() {

        try {
            await api.post("/auth/logout");
            setUser(null)

        } catch (error) {
          console.error("Logout failed:",error)  
        }
    }

    return <AuthContext.Provider
        value={
            ({user,
            setUser,
            loading,
            logout,
            checkAuth
})}>
        {children}
    </AuthContext.Provider>
}

