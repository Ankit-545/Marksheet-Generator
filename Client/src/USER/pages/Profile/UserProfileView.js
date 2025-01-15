import React, { useState, useEffect } from 'react';
import { useUser } from "../../../Context/UserContext";  // Access user data from context
import axios from 'axios';
import { useNavigate } from 'react-router-dom';  // For navigation

function UserProfileView() {
  const { user, logout } = useUser();  // Get user data and logout function from context
  const [userData, setUserData] = useState(null);  // Store user profile data
  const [loading, setLoading] = useState(true);    // Loading state
  const [error, setError] = useState(null);        // Error state
  const navigate = useNavigate();  // Navigation hook

  // Fetch email and token from localStorage
  const email = localStorage.getItem('userEmail');
  const token = localStorage.getItem('jwtToken');

  useEffect(() => {
    // Check if user data is available in context or localStorage
    if (user) {
      setUserData(user); // Use user data from context if available
      setLoading(false);
    } else if (email && token) {
      // If email and token are available in localStorage, fetch user data from the API
      const fetchUserData = async () => {
        try {
          console.log('Requesting user data for email:', email);  // Log the email
          console.log('Using token:', token);  // Log the token

          const response = await axios.get(`${process.env.REACT_APP_API}/api/user/get/${email}`, {
            headers: {
              Authorization: `Bearer ${token}`, // Set Authorization header with JWT token
            },
          });
          
          console.log('API Response:', response.data);  // Log response data

          setUserData(response.data);  // Set the user data from API response
          localStorage.setItem('userData', JSON.stringify(response.data)); // Store in localStorage
        } catch (err) {
          console.error('Error fetching user data:', err);
          setError('Failed to load user data.');
        } finally {
          setLoading(false);
        }
      };
      fetchUserData();
    } else {
      setError('No user logged in.');
      setLoading(false);
    }
  }, [email, user, token]);  // Re-run effect if email, user, or token changes

  // Show loading state while fetching data
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg font-semibold">Loading...</div>
      </div>
    );
  }

  // If there's an error, display the error message
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500 font-semibold">
        <p>{error}</p>
      </div>
    );
  }

  // Handle logout
  const handleLogout = () => {
    logout();  // Call the logout function from context
    localStorage.removeItem('userEmail');  // Remove email from localStorage
    localStorage.removeItem('userData');  // Remove user data from localStorage
    localStorage.removeItem('jwtToken');  // Remove token from localStorage
    navigate('/login');  // Redirect to the login page
  };

  // Handle reset password (redirect to a reset password page or modal)
  const handleResetPassword = () => {
    navigate('/reset-password');  // reset password page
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
        <div className="mt-8 flex space-x-4">
          <button
            onClick={handleLogout}
            className="w-1/2 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Logout
          </button>
          <button
            onClick={handleResetPassword}
            className="w-1/2 py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Reset Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfileView;
