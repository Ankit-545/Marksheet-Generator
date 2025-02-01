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
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false); // State to show Forgot Password modal
  const [resetEmail, setResetEmail] = useState(''); // Email for password reset
  const [resetError, setResetError] = useState(null); // Error for password reset modal

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    const credentials = { email, password };

    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${process.env.REACT_APP_API}/api/user/Valid/${email}/${password}`,
        { params: credentials }
      );

      if (response.status === 200) {
        login(response.data.email, response.data.name);

        const token = response.data.token;
        const role = response.data.role;
        localStorage.setItem("jwtToken", token);
        localStorage.setItem('userEmail', email);

        if (role === 'ROLE_USER') {
          setRedirectToHome(true);
        } else {
          setRedirectToAdmin(true);
        }
      }
    } catch (err) {
      console.error("Error logging in:", err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Forgot Password
  const handleForgotPassword = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API}/api/user/forgot-password`,
        { email: resetEmail }
      );
      if (response.status === 200) {
        alert("Password reset link sent to your email.");
        setShowForgotPasswordModal(false); // Close the modal on success
      }
    } catch (err) {
      setResetError("Failed to send reset link. Please try again.");
    }
  };

  // If login successful, redirect to profile page
  if (redirectToHome) {
    return <Navigate to="/home" />;
  }
  if (redirectToAdmin) {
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
                    onChange={(e) => setEmail(e.target.value)}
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
                    <a
                      href="#"
                      className="font-semibold text-indigo-600 hover:text-indigo-500"
                      onClick={(e) => { e.preventDefault(); setShowForgotPasswordModal(true); }}
                    >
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              {error && <div className="text-red-500 text-sm text-center mt-2">{error}</div>}

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <a href="/Home" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Reset Password</h2>

            <div>
              <label htmlFor="resetEmail" className="block text-sm font-medium text-gray-600">Enter your email</label>
              <input
                id="resetEmail"
                name="resetEmail"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your email address"
              />
            </div>

            {resetError && <div className="text-red-500 text-sm text-center mt-2">{resetError}</div>}

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setShowForgotPasswordModal(false)}
                className="py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 focus:outline-none"
              >
                Cancel
              </button>
              <button
                onClick={handleForgotPassword}
                className="py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 focus:outline-none"
              >
                Send Reset Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
