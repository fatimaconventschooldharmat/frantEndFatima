import axios from 'axios';
import React, { useEffect } from 'react'
import { useAppContext } from '../context/AppContext';

const AuthSuccess = () => {
    const { navigate, setUser } = useAppContext();

    useEffect(() => {

        const handleAuth = async () => {
            const params = new URLSearchParams(window.location.search);
            console.log(params);
            const token = params.get('token');
            console.log("Token:", token);
            // You can now use the token as needed, e.g., store it, make API calls, etc.
            if (token) {
                localStorage.setItem('authToken', token);
                try {
                    const res = await axios.get('/auth/me', {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });

                    if (res.data.success) {
                        setUser(res.data.user);
                        navigate('/')
                    }
                } catch (error) {
                    console.error("Error handling auth token:", error);
                }
            }

        }

        handleAuth();
    }, [navigate]);


    return (
        <div>
            Looging in.....
        </div>
    )
}

export default AuthSuccess