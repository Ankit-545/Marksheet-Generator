import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import { TrashIcon } from '@heroicons/react/24/outline'; // Correct import path for Heroicons v2 

function UserAccess() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  // Function to fetch all users
  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('jwtToken'); // Retrieve the token from localStorage
      const response = await axios.get('http://localhost:8090/api/user/get', {
        headers: {
          Authorization: `Bearer ${token}`, // Set Authorization header with JWT token
        },
      });
      setUsers(response.data); // Assuming the API response contains an array of users
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  // Delete user function by email
  const handleDeleteUser = async () => {
    try {
      const token = localStorage.getItem('jwtToken');
      console.log("Calling Delete API : ", userToDelete.email);
      await axios.get(`http://localhost:8090/api/user/delete/${userToDelete.email}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // After successful deletion, fetch the updated user list
      fetchAllUsers();
      setConfirmDelete(false); // Close the confirmation dialog
      setUserToDelete(null); // Reset the user to delete
    } catch (err) {
      console.log(err);
      setError('Failed to delete user');
    }
  };

  // Show the confirmation dialog when clicking delete
  const confirmDeleteUser = (user) => {
    setUserToDelete(user); // Set the user that is about to be deleted
    setConfirmDelete(true); // Open the confirmation dialog
  };

  // Cancel the delete action
  const cancelDelete = () => {
    setConfirmDelete(false); // Close the confirmation dialog
    setUserToDelete(null); // Reset the user to delete
  };

  // Fetch users when component mounts
  useEffect(() => {
    fetchAllUsers();
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {/* Table displaying user data */}
      <div className="mt-4">
        {users.length > 0 ? (
          <table className="min-w-full table-auto">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Department</th>
                <th className="px-4 py-2 text-left">Role</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-2">{user.firstName} {user.lastName}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.dept}</td>
                  <td className="px-4 py-2">{user.role}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => confirmDeleteUser(user)}
                      className="text-red-600 hover:text-red-800"
                    >
                      {/* Trash icon for delete */}
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No users available</div>
        )}
      </div>

      {/* Confirmation dialog */}
      {confirmDelete && userToDelete && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg mb-4">Are you sure you want to delete {userToDelete.firstName} {userToDelete.lastName}?</h3>
            <div className="flex justify-between">
              <button
                onClick={handleDeleteUser} // Call handleDeleteUser directly, no need to pass the email
                className="bg-red-500 text-white py-2 px-4 rounded"
              >
                Yes, Delete
              </button>
              <button
                onClick={cancelDelete}
                className="bg-gray-300 text-gray-700 py-2 px-4 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserAccess;
