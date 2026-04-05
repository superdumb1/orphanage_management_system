"use client"
import React, { createContext, useContext, useState } from 'react'
const AppContext = createContext<AppContextTypes|null>(null);
interface AppContextTypes {
    isLoggedIn: boolean,
    Login:()=>Promise<void>,
    Logout:()=>Promise<void>
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
    const Login = async() => { setIsLoggedIn(true) }//todo
    const Logout = async() => { setIsLoggedIn(false) }//todo

    return (
        <AppContext.Provider value={{ isLoggedIn, Login,Logout}}>


            {children}


        </AppContext.Provider>
    )
}

export const useAppContext = (): AppContextTypes => {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error(" useAppContext must be used within an <AppProvider>!");
    }
    return context;
};