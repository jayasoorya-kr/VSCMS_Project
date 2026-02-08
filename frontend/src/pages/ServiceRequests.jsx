import React, { useEffect, useState, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

const ServiceRequests = () => {
  const { user } = useContext(AuthContext); // Get current user role
  const [requests, setRequests] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form Data State
  const [formData, setFormData] = useState({
    description: '',
    service_type: 'AC',
    priority: 'MEDIUM',
    vendor: '' // Default to empty string
  });

  // Fetch Data on Load
  useEffect(() => {
    fetchRequests();
    // Only fetch vendors if the user is allowed to assign them (Admin/Staff)
    if (user?.role === 'ADMIN' || user?.role === 'STAFF') {
        fetchVendors();
    }
  }, [user]);

  const fetchRequests = async () => {
    try {
      const res = await api.get('service-requests/');
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchVendors = async () => {
    try {
      const res = await api.get('vendors/');
      setVendors(res.data);
    } catch (err) {
      console.error("Error fetching vendors:", err);
    }
  };

  // --- SUBMIT NEW TICKET ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Prepare the payload
    const payload = { ...formData };
    
    // 2. CRITICAL FIX: If vendor is empty string "", send null instead
    // The backend expects an Integer ID or Null, not an empty string.
    if (payload.vendor === "") {
        payload.vendor = null;
    }

    try {
      await api.post('service-requests/', payload);
      setShowModal(false);
      fetchRequests(); // Refresh list
      alert("Ticket Raised Successfully!");
      // Reset Form
      setFormData({ description: '', service_type: 'AC', priority: 'MEDIUM', vendor: '' });
    } catch (err) {
      // Log the exact error from the backend to the browser console
      console.error("Error raising ticket:", err.response?.data || err.message);
      alert("Error raising ticket. Check console (F12) for details.");
    }
  };

  // --- UPDATE STATUS (For Vendors/Admins) ---
  const handleStatusChange = async (id, newStatus) => {
    try {
        await api.patch(`service-requests/${id}/`, { status: newStatus });
        // Optimistic UI update (update list immediately without refetching)
        setRequests(requests.map(req => 
            req.id === id ? { ...req, status: newStatus } : req
        ));
    } catch (error) {
        console.error("Failed to update status:", error);
        alert("Failed to update status");
    }
  };

  // --- HELPER: Badge Colors ---
  const getPriorityColor = (p) => {
    if (p === 'CRITICAL' || p === 'HIGH') return 'text-red-600 font-bold border-red-200 bg-red-50';
    if (p === 'MEDIUM') return 'text-orange-500 border-orange-200 bg-orange-50';
    return 'text-green-600 border-green-200 bg-green-50';
  };

  const getStatusBadge = (status) => {
      switch(status) {
          case 'OPEN': return 'bg-blue-100 text-blue-800';
          case 'ASSIGNED': return 'bg-yellow-100 text-yellow-800';
          case 'IN_PROGRESS': return 'bg-purple-100 text-purple-800';
          case 'COMPLETED': return 'bg-green-100 text-green-800';
          default: return 'bg-gray-100 text-gray-800';
      }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Service Helpdesk</h1>
        
        {/* Only Staff & Admin can raise tickets */}
        {(user?.role === 'ADMIN' || user?.role === 'STAFF') && (
            <button 
            onClick={() => setShowModal(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700 transition"
            >
            + Raise Ticket
            </button>
        )}
      </div>

      {loading ? <p>Loading tickets...</p> : (
        <div className="grid gap-4">
          {requests.length === 0 ? (
            <div className="bg-white p-6 rounded shadow text-center text-gray-500">
                No service requests found.
            </div>
          ) : null}
          
          {requests.map((req) => (
            <div key={req.id} className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-start md:items-center border-l-4 border-purple-500 hover:shadow-lg transition">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                    <span className="font-bold text-lg text-gray-800">{req.service_type} Request</span>
                    <span className={`text-xs uppercase px-2 py-0.5 rounded border ${getPriorityColor(req.priority)}`}>
                        {req.priority}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusBadge(req.status)}`}>
                        {req.status}
                    </span>
                </div>
                <p className="text-gray-600 mb-2">{req.description}</p>
                <div className="text-sm text-gray-500 flex flex-col sm:flex-row sm:space-x-6">
                    <span>📅 {new Date(req.created_at).toLocaleDateString()}</span>
                    <span>👤 Raised by: {req.created_by_name || "Unknown"}</span>
                    <span>👷 Assigned to: <strong>{req.vendor_name || "Unassigned"}</strong></span>
                </div>
              </div>

              {/* Vendor Action Area: Dropdown to change status */}
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center min-w-[150px]">
                  {(user?.role === 'VENDOR' || user?.role === 'ADMIN') ? (
                      <select 
                        className="w-full border p-2 rounded bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
                        value={req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value)}
                      >
                          <option value="OPEN" disabled>Open</option>
                          <option value="ASSIGNED">Assigned</option>
                          <option value="IN_PROGRESS">In Progress</option>
                          <option value="COMPLETED">Completed</option>
                      </select>
                  ) : (
                    // Staff just sees the status text, no dropdown
                    <span className="text-gray-400 text-sm italic">Status: {req.status}</span>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- MODAL (Raise Ticket) --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded shadow-lg w-96 max-w-full mx-4">
            <h2 className="text-xl font-bold mb-4">Raise New Ticket</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Issue Description</label>
                <textarea 
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-purple-500" 
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                  placeholder="Describe the issue..."
                />
              </div>
              
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Service Type</label>
                <select 
                    className="w-full border p-2 rounded"
                    value={formData.service_type}
                    onChange={(e) => setFormData({...formData, service_type: e.target.value})}
                >
                    <option value="AC">Air Conditioning</option>
                    <option value="IT">IT Support</option>
                    <option value="PLUMBING">Plumbing</option>
                    <option value="CCTV">CCTV</option>
                    <option value="CLEANING">Cleaning</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Priority</label>
                <select 
                    className="w-full border p-2 rounded"
                    value={formData.priority}
                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                </select>
              </div>

              {/* Only Admin/Staff can choose vendor. Staff might default to Auto */}
              <div className="mb-4">
                <label className="block text-sm font-bold mb-1">Assign Vendor (Optional)</label>
                <select 
                    className="w-full border p-2 rounded"
                    value={formData.vendor}
                    onChange={(e) => setFormData({...formData, vendor: e.target.value})}
                >
                    <option value="">-- Auto / Later --</option>
                    {vendors.map(v => <option key={v.id} value={v.id}>{v.name} ({v.service_type})</option>)}
                </select>
              </div>

              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">Cancel</button>
                <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceRequests;