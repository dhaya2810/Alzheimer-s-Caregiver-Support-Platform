import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../firebase/config';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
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
        } catch (err) {
            setError('Failed to log in. Please check your email and password.');
        }
        setLoading(false);
    };

    return (
        <>
            {/* Page Title and Subtitle */}
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-800">Welcome to MemoryMate</h1>
                <p className="text-gray-500 mt-2">Your Daily Companion for Cognitive Wellness</p>
            </div>

            {/* The Form Itself */}
            <form onSubmit={handleLogin} className="space-y-4">
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-4 bg-gray-100 text-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-mm-teal" />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full p-4 bg-gray-100 text-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-mm-teal" />
                <div className="text-right">
                    <Link to="/forgot-password" className="text-sm text-gray-500 hover:text-mm-teal">Forgot password?</Link>
                </div>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <div className="pt-4 space-y-4">
                    <button type="submit" disabled={loading} className="w-full p-4 bg-mm-teal text-white rounded-full font-bold text-lg shadow-md hover:bg-opacity-90 transition-all disabled:bg-opacity-50">
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <Link to="/register" className="w-full block text-center p-4 bg-gray-100 text-gray-800 rounded-full font-bold text-lg shadow-md hover:bg-gray-200 transition-all">
                        Register
                    </Link>
                </div>
            </form>
        </>
    );
}