import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import { TrashIcon, UserIcon } from '@heroicons/react/24/outline'; // Import icons for users

function UserAccess() {
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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
      const allUsers = response.data; // Assuming the API response contains an array of users

      // Separate users based on role
      const adminUsers = allUsers.filter((user) => user.role === 'ROLE_ADMIN');
      const regularUsers = allUsers.filter((user) => user.role === 'ROLE_USER');
      
      setAdmins(adminUsers);
      setUsersList(regularUsers);
      setUsers(allUsers); // Store all users for filtering
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  // Handle search input change
  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    // If the search is cleared, reset the lists to show all users
    if (query === '') {
      setAdmins(users.filter((user) => user.role === 'ROLE_ADMIN'));
      setUsersList(users.filter((user) => user.role === 'ROLE_USER'));
    } else {
      // Filter users based on the search query (name or email) for both admins and regular users
      const filteredAdmins = admins.filter((user) =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) 
      );
      
      const filteredRegularUsers = usersList.filter((user) =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.dept.toLowerCase().includes(query)
      );
      
      // Update the state with filtered users
      setAdmins(filteredAdmins);
      setUsersList(filteredRegularUsers);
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
    <div className="max-w-7xl mx-auto p-4">
      {loading && <div className="text-center py-4">Loading...</div>}
      {error && <div className="text-center text-red-500 py-4">{error}</div>}

      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">User Management</h2>
        <div className="relative w-1/3">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search users..."
            className="w-full p-2 pl-8 pr-4 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M18.5 10a7.5 7.5 0 111.88-2.65M18.5 10A7.5 7.5 0 0112 18.5 7.5 7.5 0 0118.5 10z"
            />
          </svg>
        </div>
      </div>

      {/* Admin Users Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Admin Users ({admins.length})</h3>
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          {admins.length > 0 ? (
            <table className="min-w-full table-auto text-sm text-gray-700">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Department</th>
                  <th className="px-6 py-3 text-left">Role</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((user) => (
                  <tr key={user.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 flex items-center">
                      <UserIcon className="h-5 w-5 mr-2 text-blue-500" />
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">{user.dept}</td>
                    <td className="px-6 py-4">{user.role}</td>
                    <td className="px-6 py-4">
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
            <div className="text-center p-4">No admin users available</div>
          )}
        </div>
      </div>

      {/* Regular Users Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Regular Users ({usersList.length})</h3>
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          {usersList.length > 0 ? (
            <table className="min-w-full table-auto text-sm text-gray-700">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Department</th>
                  <th className="px-6 py-3 text-left">Role</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((user) => (
                  <tr key={user.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 flex items-center">
                      <UserIcon className="h-5 w-5 mr-2 text-blue-500" />
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">{user.dept}</td>
                    <td className="px-6 py-4">{user.role}</td>
                    <td className="px-6 py-4">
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
            <div className="text-center p-4">No regular users available</div>
          )}
        </div>
      </div>

      {/* Confirmation dialog */}
      {confirmDelete && userToDelete && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg mb-4">Are you sure you want to delete {userToDelete.firstName} {userToDelete.lastName}?</h3>
            <div className="flex justify-between">
              <button
                onClick={handleDeleteUser} // Call handleDeleteUser directly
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
