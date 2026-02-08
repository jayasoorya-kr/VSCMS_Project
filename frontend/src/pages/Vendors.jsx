import React, { useEffect, useState } from 'react';
import api from '../api/api';
import Modal from '../components/Modal';

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    organization_number: '',
    service_type: 'IT', // Default value matching Django model
    contact_name: '',
    contact_email: '',
    contact_phone: '',
    address: ''
  });

  // Fetch vendors on load
  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const response = await api.get('vendors/');
      setVendors(response.data);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('vendors/', formData);
      setIsModalOpen(false); // Close modal
      fetchVendors();        // Refresh list
      // Reset form
      setFormData({
        name: '',
        organization_number: '',
        service_type: 'IT',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        address: ''
      });
    } catch (error) {
      console.error('Error adding vendor:', error);
      alert('Failed to add vendor. Check console for details.');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Vendor Management</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add Vendor
        </button>
      </div>

      {/* Vendor List Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{vendor.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {vendor.service_type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{vendor.contact_name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{vendor.contact_email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Vendor Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Vendor">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Company Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Org/License No</label>
              <input type="text" name="organization_number" value={formData.organization_number} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Service Type</label>
              <select name="service_type" value={formData.service_type} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm">
                <option value="IT">IT Support</option>
                <option value="AC">Air Conditioning</option>
                <option value="CCTV">CCTV & Security</option>
                <option value="CLEANING">Cleaning</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contact Person</label>
            <input type="text" name="contact_name" value={formData.contact_name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="contact_email" value={formData.contact_email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input type="text" name="contact_phone" value={formData.contact_phone} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <textarea name="address" value={formData.address} onChange={handleChange} rows="2" className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm"></textarea>
          </div>

          <div className="flex justify-end pt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="mr-3 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
              Save Vendor
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Vendors;