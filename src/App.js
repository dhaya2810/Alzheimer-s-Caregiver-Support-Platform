import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

// --- Import Components ---
import AuthLayout from './components/layout/AuthLayout';
import LoginPage from './components/Loginpage';
import RegistrationPage from './components/Registration/RegistrationForm';
import DashboardPage from './pages/DashboardPage';

const LoadingSpinner = () => <div className="p-8 text-center"><h1>Loading...</h1></div>;
const PendingApprovalPage = () => <div className="p-8 text-center"><h1>Registration Submitted!</h1></div>;


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <BrowserRouter>
      <Routes>
        
        {/* --- Authentication Routes --- */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        </Route>

        {/* --- Standalone Routes (no layout) --- */}
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegistrationPage />} />
        <Route path="/pending-approval" element={<PendingApprovalPage />} />

        {/* --- Protected Application Routes --- */}
        <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/login" />} />

        {/* --- Default Route --- */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />

      </Routes>
    </BrowserRouter> // <-- THIS IS THE FIX. It is now correctly </BrowserRouter>
  );
}

export default App;