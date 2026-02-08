import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { 
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const res = await api.get('dashboard/metrics/');
      setMetrics(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6">Loading Dashboard...</div>;
  if (!metrics) return <div className="p-6">Error loading data.</div>;

  // Prepare Data for Charts
  const contractData = [
    { name: 'Active', value: metrics.contracts.active, color: '#10B981' }, // Green
    { name: 'Expiring', value: metrics.contracts.expiring, color: '#F59E0B' }, // Orange
    { name: 'Expired', value: metrics.contracts.expired, color: '#EF4444' }, // Red
  ];

  const requestData = [
    { name: 'Open', value: metrics.requests.open, fill: '#3B82F6' },
    { name: 'Pending', value: metrics.requests.pending, fill: '#8B5CF6' },
    { name: 'Completed', value: metrics.requests.completed, fill: '#10B981' },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Executive Dashboard</h1>

      {/* --- TOP CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm uppercase">Total Vendors</h3>
          <p className="text-3xl font-bold text-gray-800">{metrics.total_vendors}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm uppercase">Active Contracts</h3>
          <p className="text-3xl font-bold text-gray-800">{metrics.contracts.active}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
          <h3 className="text-gray-500 text-sm uppercase">Expired Contracts</h3>
          <p className="text-3xl font-bold text-gray-800">{metrics.contracts.expired}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
          <h3 className="text-gray-500 text-sm uppercase">Open Requests</h3>
          <p className="text-3xl font-bold text-gray-800">{metrics.requests.open}</p>
        </div>
      </div>

      {/* --- CHARTS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* PIE CHART: CONTRACT STATUS */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Contract Status Overview</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={contractData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {contractData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* BAR CHART: REQUESTS */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Service Requests by Status</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={requestData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;