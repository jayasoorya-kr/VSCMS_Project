import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register'; 

// Protected Pages
import Dashboard from './pages/Dashboard';
import Vendors from './pages/Vendors';
import Contracts from './pages/Contracts';
import ServiceRequests from './pages/ServiceRequests';
import AdminApprovals from './pages/AdminApprovals'; // <--- 1. NEW IMPORT

function App() {
  return (
    <BrowserRouter>
      <AuthProviderWrapper />
    </BrowserRouter>
  );
}

// Separate component to safely use useNavigate inside AuthProvider
const AuthProviderWrapper = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* --- Public Routes --- */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* --- Protected Routes --- */}
        {/* Wrapped in Layout (Sidebar + Content Area) */}
        <Route element={<Layout />}>
          
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/requests" element={<ServiceRequests />} />
          
          {/* 2. NEW ROUTE: This fixes the 404 error */}
          <Route path="/approvals" element={<AdminApprovals />} />
        
        </Route>

        {/* --- Catch-All (404) --- */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
              <p className="text-gray-600 mb-8">Page Not Found</p>
              <a href="/" className="text-blue-600 hover:underline">Go Home</a>
            </div>
          </div>
        } />
      </Routes>
    </AuthProvider>
  );
};

export default App;