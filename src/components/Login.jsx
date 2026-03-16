
import React from "react";
import { useAppContext } from "../context/AppContext";

const Login = () => {
    const { setShowUserLogin, navigate, fetchUser } = useAppContext();

    const handleGoogleLogin = () => {
        window.open("http://localhost:4000/auth/google", "_self");
    }

    return (
        <div onClick={() => setShowUserLogin(false)} className="fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-primary-dull bg-black/50">
            <div className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-primary rounded-lg shadow-xl border border-gray-200 bg-white">
                <p className="text-2xl font-medium m-auto w-full text-center">
                    <span className="text-primary">Login</span>
                </p>
                <p className="text-center w-full text-gray-600">Sign in with your Google account</p>
                <button onClick={handleGoogleLogin} className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login