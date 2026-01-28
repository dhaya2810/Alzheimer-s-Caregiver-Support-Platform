import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config'; // Correct path from src/components/
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // The router in App.js will now automatically handle the redirect
            // because the `user` state will change. We don't need a navigate() call here.
        } catch (err) {
            setError('Failed to log in. Please check your email and password.');
            console.error("Login Error:", err);
        }
        setLoading(false);
    };

    return (
        // This content will be placed inside the <Outlet /> of AuthLayout.js
        <>
            {/* Title and Subtitle */}
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-[#0d151b]">
                    Welcome to MemoryMate
                </h1>
                <p className="text-base text-[#4c749a] mt-2">
                    Your Daily Companion for Cognitive Wellness
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-4 bg-[#e7edf3] text-[#0d151b] placeholder:text-[#4c749a] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7197A3]"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full p-4 bg-[#e7edf3] text-[#0d151b] placeholder:text-[#4c749a] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7197A3]"
                />
                
                <div className="text-left">
                    <Link to="/forgot-password" className="text-sm text-[#4c749a] hover:text-[#7197A3]">
                        Forgot password?
                    </Link>
                </div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                {/* Buttons */}
                <div className="pt-6 space-y-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full p-4 bg-[#7197A3] text-white rounded-full font-bold text-lg shadow-lg hover:bg-opacity-90 transition-all disabled:bg-opacity-70"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <Link 
                        to="/register"
                        className="w-full block text-center p-4 bg-[#e7edf3] text-[#0d151b] rounded-full font-bold text-lg shadow-md hover:bg-gray-300 transition-all"
                    >
                        Register
                    </Link>
                </div>
            </form>
        </>
    );
}