/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.withCredentials = true;


export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const currency = import.meta.env.VITE_CURRENCY; // You can set this dynamically based on user preference or location
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isSeller, setIsSeller] = useState(false);
    const [isTeacher, setIsTeacher] = useState(false);
    const [showUserLogin, setShowUserLogin] = useState(false);


    const [searchchQuery, setSearchQuery] = useState("");

    // fetch seller status
    const fetchSeller = async () => {
        try {
            const { data } = await axios.get('/api/seller/is-auth');
            if (data.success) {
                setIsSeller(true);
            } else {
                setIsSeller(false);
            }
        } catch (error) {
            setIsSeller(false);
            console.log("Error fetching seller status:", error);
        }
    }

    const fetchTeacher = async () => {
        try {
            const { data } = await axios.get('/api/teacher/is-auth');
            if (data.success) {
                setIsTeacher(true);
            } else {
                setIsTeacher(false);
            }
        } catch (error) {
            setIsTeacher(false);
            console.log("Error fetching teacher status:", error);
        }
    }

    // fetch user auth status      // user data &  cart data

    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user/is-auth');
            if (data.success) {
                setUser(data.user);

            } else {
                setUser(null);
                console.log("User not authenticated:", data.message);
            }
        } catch (error) {
            setUser(null);
            console.log("Error fetching user:", error.message);
        }
    }







    useEffect(() => {
        fetchUser();
        fetchSeller();
        fetchTeacher();
    }, []);


    const value = {
        navigate, user, setUser, isSeller, setIsSeller, isTeacher, setIsTeacher, showUserLogin,
        setShowUserLogin, currency,
        searchchQuery, setSearchQuery, axios, fetchUser,

    };
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = () => {
    return useContext(AppContext);
}