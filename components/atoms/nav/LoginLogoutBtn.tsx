"use client"
import { useAppContext } from '@/Providers/AppProvider'
import React from 'react'

const LoginLogoutBtn = () => {
    const { isLoggedIn, Logout } = useAppContext()
    const buttonClassNames = "border px-4 py-1 rounded rounded-full bg-primary font-bold"
    if (isLoggedIn === true) {
        return (
            <button className={buttonClassNames} onClick={Logout}>
                logout
            </button>
        )
    }
    return (
        <button className={buttonClassNames} onClick={Logout}>
            login
        </button>
    )

}

export default LoginLogoutBtn