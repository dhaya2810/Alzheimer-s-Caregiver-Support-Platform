import React from 'react';
import { Outlet } from 'react-router-dom'; // Make sure Outlet is imported
import loginArt from '../../assets/login-art.png';

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center">
            {/* Top Image Section */}
            <div className="w-full flex justify-center p-8 bg-white">
                 <img src={loginArt} alt="Cognitive wellness art" className="max-w-xs w-full h-auto object-contain" />
            </div>

            {/* Bottom Content "Card" Section */}
            <div className="w-full bg-white flex-grow p-8 rounded-t-3xl shadow-2xl">
                <div className="max-w-md mx-auto">
                    {/* The child route (LoginPage) will be rendered here */}
                    <Outlet />
                </div>
            </div>
        </div>
    );
}