import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import { Outlet, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Layout = () => {
  // 🔒 Use the Live Context State
  const { user } = useContext(AuthContext);

  // If user is null (not logged in), kick them out immediately.
  // We don't need to check loading here because AuthContext handles it.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;