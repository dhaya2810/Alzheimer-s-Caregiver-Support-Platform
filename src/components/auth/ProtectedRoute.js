import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

/**
 * This component now receives the user object as a prop.
 * This is more reliable than checking auth.currentUser directly inside the component.
 */
const ProtectedRoute = ({ user }) => {
    if (!user) {
        // If no user is passed in, redirect to the login page.
        return <Navigate to="/login" replace />;
    }

    // If a user exists, render the child component (e.g., DashboardPage).
    return <Outlet />;
};

export default ProtectedRoute;