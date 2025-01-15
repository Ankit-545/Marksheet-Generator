// src/components/Login.js

import React, { useState } from "react";
import { useUser } from "../../Context/UserContext";  // Access the login function from context
import { Navigate } from "react-router-dom";  // To handle redirection
import axios from "axios";

function Login() {
  const { login } = useUser();  // Access login function from context
  const [email, setEmail] = useState('');  // User's email
  const [password, setPassword] = useState('');  // User's password
  const [loading, setLoading] = useState(false);  // Loading state during API call
  const [error, setError] = useState(null);  // Error message if any
  const [redirectToHome, setRedirectToHome] = useState(false);  // To trigger redirection
  const [redirectToAdmin, setRedirectToAdmin] = useState(false);  // To trigger redirection

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prepare credentials to send to API
    const credentials = { email, password };

    try {
      setLoading(true);  // Set loading to true when making request
      setError(null);  // Reset error if any
      const token = localStorage.getItem('jwtToken')
      // API request to validate credentials
      const response = await axios.get(
        `${process.env.REACT_APP_API}/api/user/Valid/${email}/${password}`,  // Your API URL
        { params: credentials },
      );

      if (response.status === 200) {
        console.log("Login successful:", response.data);

        // On success, login the user by setting their data in context
        login(response.data.email, response.data.name);

        // Save the user data in sessionStorage
        const token = response.data.token;  
        const role = response.data.role;
       console.log("role "+role +" : "+ token); 
        localStorage.setItem("jwtToken", token); // Save the token


        // Store the user-entered email in localStorage (not the response email)
        localStorage.setItem('userEmail', email);  // Store the email entered by the user
    

        // Trigger redirection to profile page
       if (role === 'ROLE_USER') {
  setRedirectToHome(true);
} else{
   setRedirectToAdmin(true);
}
      }
    } catch (err) {
      console.error("Error logging in:", err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);  // Reset loading state
    }
  };

  // If login successful, redirect to profile page
  if (redirectToHome) {
    return <Navigate to="/home" />;

  }
  if (redirectToAdmin){
    return <Navigate to="/admin" />;
  }


  return (
    <div className="bg-pink-100 flex items-center justify-center min-h-screen">
      <div className="border-2 border-black bg-white p-8 rounded-lg shadow-lg">
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-20 w-auto"
              src="https://th.bing.com/th/id/OIP.5hWSGTNFS8U-o-RZfvPnNAAAAA?rs=1&pid=ImgDetMain"
              alt="University"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              Sign in to your account
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}  // Update email state
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                    Password
                  </label>
                  <div className="text-sm">
                    <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                      Forgot password?
                    </a>
                  </div>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}  // The value of the password input field is controlled by the password state
                    onChange={(e) => setPassword(e.target.value)}  // Update the password state when the user types
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              {/* Display error if any */}
              {error && (
                <div className="text-red-500 text-sm text-center mt-2">{error}</div>
              )}

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  disabled={loading}  // Disable button while loading
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <a href="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
