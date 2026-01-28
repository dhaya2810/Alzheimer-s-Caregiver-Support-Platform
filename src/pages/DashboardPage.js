import React from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config'; // Correct path from pages/
import { signOut } from 'firebase/auth';

export default function DashboardPage() {
    const navigate = useNavigate();
    const user = auth.currentUser;

    const handleLogout = async () => {
        try {
            await signOut(auth);
            // The router in App.js will automatically handle redirecting to login
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
                <h1 className="text-3xl font-bold text-green-600 mb-2">
                    Login Successful!
                </h1>
                
                <p className="text-lg text-gray-700">
                    Welcome to your MemoryMate Dashboard.
                </p>

                {user && (
                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                        <p className="text-sm text-gray-500">You are logged in as:</p>
                        <p className="font-semibold text-green-800">{user.email}</p>
                    </div>
                )}
                
                <div className="mt-8">
                    <button 
                        onClick={handleLogout}
                        className="w-full p-3 bg-red-500 text-white font-bold rounded-full shadow-md hover:bg-red-600 transition-all"
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
}