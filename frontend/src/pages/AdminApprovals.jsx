import React, { useEffect, useState } from 'react';
import api from '../api/api';

const AdminApprovals = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    try {
      const response = await api.get('admin/pending-users/');
      setPendingUsers(response.data);
    } catch (error) {
      console.error("Error fetching pending users", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm("Approve this user?")) return;
    try {
      await api.patch(`admin/approve-user/${id}/`);
      setPendingUsers(pendingUsers.filter(user => user.id !== id));
      alert("User Approved!");
    } catch (error) {
      alert("Failed to approve user.");
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Reject and delete this user?")) return;
    try {
      await api.delete(`admin/reject-user/${id}/`);
      setPendingUsers(pendingUsers.filter(user => user.id !== id));
      alert("User Rejected.");
    } catch (error) {
      alert("Failed to reject user.");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Pending Approvals</h1>
      
      {pendingUsers.length === 0 ? (
        <div className="bg-green-50 p-6 rounded text-green-700">
            No pending registration requests.
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Username</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Joined</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {pendingUsers.map((user) => (
                <tr key={user.id}>
                    <td className="px-6 py-4 font-medium">{user.username}</td>
                    <td className="px-6 py-4 text-gray-500">{user.email}</td>
                    <td className="px-6 py-4">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {user.role}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{user.date_joined}</td>
                    <td className="px-6 py-4 space-x-2">
                        <button 
                            onClick={() => handleApprove(user.id)}
                            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                        >
                            Approve
                        </button>
                        <button 
                            onClick={() => handleReject(user.id)}
                            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                        >
                            Reject
                        </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      )}
    </div>
  );
};

export default AdminApprovals;