import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 flex flex-col items-center justify-center text-white px-4">
      <div className="max-w-4xl text-center">
        {/* Hero Icon */}
        <div className="mb-8 flex justify-center">
          <div className="bg-white p-4 rounded-full shadow-lg">
            <span className="text-6xl">🏢</span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          VSCMS Enterprise
        </h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
          The complete solution for tracking Vendors, Annual Maintenance Contracts, 
          and Service Requests in one intelligent dashboard.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link 
            to="/login" 
            className="px-8 py-4 bg-white text-blue-900 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1"
          >
            Login to Portal
          </Link>
          <a 
            href="#features" 
            className="px-8 py-4 bg-transparent border-2 border-white font-bold rounded-lg hover:bg-white/10 transition"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Feature Grid (Portfolio Showcase) */}
      <div id="features" className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h3 className="text-xl font-bold mb-2">🚀 Vendor Tracking</h3>
          <p className="text-blue-100">Centralized database for all your service providers and compliance details.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h3 className="text-xl font-bold mb-2">⚠️ Smart Expiry Alerts</h3>
          <p className="text-blue-100">Automated AI logic to flag contracts expiring within 30 days.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h3 className="text-xl font-bold mb-2">🔧 Service Workflow</h3>
          <p className="text-blue-100">End-to-end ticketing system from request creation to vendor assignment.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;