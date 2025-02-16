import React, { useState, useEffect } from 'react';
import { useUser } from "../../../Context/UserContext";  // Access user data from context
import axios from 'axios';
import { useNavigate } from 'react-router-dom';  // For navigation

function UserProfileView() {
  const { user, logout } = useUser();  // Get user data and logout function from context
  const [userData, setUserData] = useState(null);  // Store user profile data
  const [loading, setLoading] = useState(true);    // Loading state
  const [error, setError] = useState(null);        // Error state
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();  // Navigation hook
  
  const email = localStorage.getItem('userEmail');
  const token = localStorage.getItem('jwtToken');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API}/api/user/get/${email}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUserData(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load user profile data');
        setLoading(false);
      }
    };

    if (email && token) {
      fetchUserData();
    } else {
      setError('No email or token found');
      setLoading(false);
    }
  }, [email, token]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  // Handle logout
  const handleLogout = () => {
    logout();  // Call the logout function from context
    localStorage.removeItem('userEmail');  // Remove email from localStorage
    localStorage.removeItem('userData');  // Remove user data from localStorage
    localStorage.removeItem('jwtToken');  // Remove token from localStorage
    navigate('/login');  // Redirect to the login page
  };

  // Handle Reset Password Form Submission
  const handlePasswordReset = async () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords don't match");  // Show alert if passwords don't match
      return;
    }

    // Check if token exists
    if (!token) {
      alert('User is not authenticated. Please log in again.');
      return;
    }

    try {
      console.log("Sending reset password request...");
      // Pass data as JSON in the body for a PUT request (Ensure server handles it)
      const response = await axios.put(
        `${process.env.REACT_APP_API}/api/user/resetPassword`,  // Using PUT request
        {
          email: email,          // Pass email as a body data
          oldPassword: oldPassword,  // Pass oldPassword as body data
          newPassword: newPassword,  // Pass newPassword as body data
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,  // Ensure token is included in the Authorization header
          },
        }
      );

      if (response.status === 200) {
        alert('Password successfully updated');
        setShowModal(false); // Close the modal after successful password reset
      } else {
        alert(response.data);  // Show the response message in alert
      }
    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data);  // Show the error message from the server (e.g., "Old password is incorrect")
      } else {
        alert('Error during password reset. Please try again.');
      }
      console.error('Error during password reset:', err); // Log error for debugging
    }
  };

  // Handle modal close
  const handleModalClose = () => {
    setShowModal(false);
  };

  // Render the profile information once data is loaded
  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">User Profile</h1>

        {userData ? (
          <div className="space-y-6">
            <div className="flex justify-between">
              <p className="text-lg font-medium text-gray-600">Full Name:</p>
              <p className="text-lg text-gray-800">{userData.firstName} {userData.lastName}</p>
            </div>

            <div className="flex justify-between">
              <p className="text-lg font-medium text-gray-600">Email:</p>
              <p className="text-lg text-gray-800">{userData.email}</p>
            </div>

            <div className="flex justify-between">
              <p className="text-lg font-medium text-gray-600">Department:</p>
              <p className="text-lg text-gray-800">{userData.dept}</p>
            </div>

            <div className="flex justify-between">
              <p className="text-lg font-medium text-gray-600">Role:</p>
              <p className="text-lg text-gray-800">{userData.role}</p>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">No profile data found.</p>
        )}

        {/* Buttons for logout and reset password */}
        <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button
            onClick={handleLogout}
            className="w-full sm:w-1/2 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Logout
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="w-full sm:w-1/2 py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Reset Password
          </button>
        </div>
      </div>

      {/* Modal for Reset Password */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
            <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Reset Password</h2>

            <div className="space-y-6">
              {/* Old Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600">Old Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your old password"
                />
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your new password"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Confirm your new password"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 flex justify-between">
              <button
                onClick={handleModalClose}
                className="py-2 px-6 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordReset}
                className="py-2 px-6 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProfileView;
