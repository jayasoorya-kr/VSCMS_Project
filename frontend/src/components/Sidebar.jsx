import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  const userRole = user?.role || 'GUEST';

  const menuItems = [
    { 
      path: '/dashboard', 
      name: 'Dashboard', 
      icon: '📊', 
      allowedRoles: ['ADMIN', 'STAFF', 'VENDOR'] 
    },
    { 
      path: '/vendors', 
      name: 'Vendors', 
      icon: '🏢', 
      allowedRoles: ['ADMIN'] 
    },
    { 
      path: '/contracts', 
      name: 'Contracts', 
      icon: '📜', 
      allowedRoles: ['ADMIN', 'STAFF'] 
    },
    { 
      path: '/requests', 
      name: 'Service Requests', 
      icon: '🔧', 
      allowedRoles: ['ADMIN', 'STAFF', 'VENDOR'] 
    },
    // NEW: Admin Approval Page
    {
      path: '/approvals',
      name: 'User Approvals',
      icon: '✅',
      allowedRoles: ['ADMIN']
    }
  ];

  const filteredMenu = menuItems.filter(item => 
    item.allowedRoles.includes(userRole)
  );

  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen flex flex-col transition-all duration-300">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold">VSCMS Panel</h2>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">
          Logged in as: <span className="text-blue-400 font-bold">{userRole}</span>
        </p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {filteredMenu.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="mr-3 text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <Link 
            to="/" 
            className="block w-full text-center text-xs text-gray-500 hover:text-gray-300 mb-4 uppercase tracking-widest"
        >
            ← Back to Website
        </Link>

        <button 
          onClick={logout} 
          className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 p-2 rounded text-white shadow-md transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;