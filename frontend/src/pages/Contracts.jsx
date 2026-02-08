import React, { useEffect, useState } from 'react';
import api from '../api/api';

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // 1. NEW: Filter State for "Expiring Contracts Page" feature
  const [filter, setFilter] = useState('ALL'); // Options: 'ALL', 'EXPIRING'

  // Form State
  const [formData, setFormData] = useState({
    vendor: '',
    name: '',
    start_date: '',
    end_date: '',
    cost: '',
    document: null // 2. NEW: Hold the file object
  });

  useEffect(() => {
    fetchContracts();
    fetchVendors();
  }, []);

  const fetchContracts = async () => {
    try {
      const res = await api.get('contracts/');
      setContracts(res.data);
    } catch (err) {
      console.error("Error fetching contracts", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchVendors = async () => {
    try {
      const res = await api.get('vendors/');
      setVendors(res.data);
    } catch (err) {
      console.error("Error fetching vendors", err);
    }
  };

  const handleInputChange = (e) => {
    // Standard text input handling
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    // 3. NEW: Specific handler for File Input
    setFormData({ ...formData, document: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 4. NEW: Use FormData to send text + file together
    const data = new FormData();
    data.append('vendor', formData.vendor);
    data.append('name', formData.name);
    data.append('start_date', formData.start_date);
    data.append('end_date', formData.end_date);
    data.append('cost', formData.cost);
    if (formData.document) {
      data.append('document', formData.document);
    }

    try {
      await api.post('contracts/', data, {
        headers: { 'Content-Type': 'multipart/form-data' } // Required for files
      });
      setShowModal(false);
      fetchContracts();
      alert("Contract Created Successfully!");
      // Reset form
      setFormData({ vendor: '', name: '', start_date: '', end_date: '', cost: '', document: null });
    } catch (err) {
      console.error(err);
      alert("Error creating contract. Please check all fields.");
    }
  };

  // 5. NEW: Filter Logic
  const filteredContracts = contracts.filter(contract => {
    if (filter === 'EXPIRING') return contract.status === 'Expiring Soon';
    if (filter === 'EXPIRED') return contract.status === 'Expired';
    return true; // Show all
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Expiring Soon': return 'bg-orange-100 text-orange-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Contract Management</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          + New Contract
        </button>
      </div>

      {/* 6. NEW: Filter Buttons (Meets "Expiring Contracts Page" requirement) */}
      <div className="flex space-x-3 mb-6">
        <button 
            onClick={() => setFilter('ALL')} 
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${filter === 'ALL' ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'}`}
        >
            All Contracts
        </button>
        <button 
            onClick={() => setFilter('EXPIRING')} 
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${filter === 'EXPIRING' ? 'bg-orange-500 text-white shadow-md' : 'bg-white text-orange-500 border border-orange-200 hover:bg-orange-50'}`}
        >
            ⚠️ Expiring Soon
        </button>
        <button 
            onClick={() => setFilter('EXPIRED')} 
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${filter === 'EXPIRED' ? 'bg-red-600 text-white shadow-md' : 'bg-white text-red-600 border border-red-200 hover:bg-red-50'}`}
        >
            ❌ Expired
        </button>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contract Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vendor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Document</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredContracts.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-4 text-center text-gray-500">No contracts found for this filter.</td></tr>
              ) : (
                filteredContracts.map((contract) => (
                    <tr key={contract.id}>
                    <td className="px-6 py-4 font-medium text-gray-900">{contract.name}</td>
                    <td className="px-6 py-4 text-gray-500">{contract.vendor_name}</td>
                    <td className="px-6 py-4 text-gray-500">{contract.end_date}</td>
                    <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(contract.status)}`}>
                        {contract.status}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                        {contract.document ? (
                            <a 
                                href={contract.document} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline flex items-center"
                            >
                                📄 View PDF
                            </a>
                        ) : (
                            <span className="text-gray-400">No File</span>
                        )}
                    </td>
                    </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* --- MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded shadow-lg w-96 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Create New Contract</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Select Vendor</label>
                <select name="vendor" onChange={handleInputChange} className="w-full border p-2 rounded" required>
                  <option value="">-- Choose Vendor --</option>
                  {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Contract Name</label>
                <input name="name" onChange={handleInputChange} className="w-full border p-2 rounded" placeholder="e.g. HVAC AMC 2024" required />
              </div>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Start Date</label>
                <input type="date" name="start_date" onChange={handleInputChange} className="w-full border p-2 rounded" required />
              </div>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">End Date</label>
                <input type="date" name="end_date" onChange={handleInputChange} className="w-full border p-2 rounded" required />
              </div>
              <div className="mb-3">
                <label className="block text-sm font-bold mb-1">Cost (AED)</label>
                <input type="number" name="cost" onChange={handleInputChange} className="w-full border p-2 rounded" required />
              </div>
              
              {/* 7. NEW: File Upload Input */}
              <div className="mb-4">
                <label className="block text-sm font-bold mb-1">Contract Document (PDF)</label>
                <input 
                    type="file" 
                    accept="application/pdf"
                    onChange={handleFileChange} 
                    className="w-full border p-2 rounded bg-gray-50" 
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setShowModal(false)} className="text-gray-500">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save Contract</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contracts;