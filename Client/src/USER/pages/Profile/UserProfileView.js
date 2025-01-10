// src/components/UserProfilePage.js

import React, { useState, useEffect } from 'react';
import { useUser } from "../../../Context/UserContext";  // Access user data from context
import axios from 'axios';

function UserProfileView() {
  const { user } = useUser();  // Get user data from context
  const [userData, setUserData] = useState(null);  // Store user profile data
  const [loading, setLoading] = useState(true);    // Loading state
  const [error, setError] = useState(null);        // Error state

  // Get email from the context (if user is logged in)
  const email = user ? user.email : sessionStorage.getItem('user') ? JSON.parse(sessionStorage.getItem('user')).email : null;

  useEffect(() => {
    if (!email) {
      setError("No user logged in.");  // If no user, show error
      setLoading(false);
      return;  // Exit early if no email is found
    }

    // Fetch user data if email is available
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API}/api/user/get/${email}`);
        setUserData(response.data);  // Set the user data
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("Failed to load user data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();  // Fetch user data on mount

  }, [email]);  // Dependency array includes 'email' from context to re-fetch when email changes

  // Show loading state while fetching data
  if (loading) {
    return <div>Loading...</div>;
  }

  // If there's an error, display the error message
  if (error) {
    return <div>{error}</div>;
  }

  // Render the profile information once data is loaded
  return (
    <div>
      <h1>User Profile</h1>
      {userData ? (
        <div>
          <p>Name: {userData.name}</p>
          <p>Email: {userData.email}</p>
          {/* Add any other user data you want to display */}
        </div>
      ) : (
        <p>No profile data found.</p>  // Show message if no data is available
      )}
    </div>
  );
}

export default UserProfileView;
