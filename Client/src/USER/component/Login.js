import React, { useState } from "react";
import { useUser } from "../../Context/UserContext";
import { Navigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [redirectToHome, setRedirectToHome] = useState(false);
  const [redirectToAdmin, setRedirectToAdmin] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState(null);
  const [otp, setOtp] = useState(Array(6).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [otpError, setOtpError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [otpSent, setOtpSent] = useState(false);
  const [passwordReset, setPasswordReset] = useState(false);

  const handleAction = async () => {
    if (!otpSent && !passwordReset) {
      // Step 1: Send OTP (Send reset link)
      try {
        const res = await axios.post(`${process.env.REACT_APP_API}/api/user/send/${resetEmail}`);
        if (res.status === 200) {
          setOtpSent(true); // Show OTP input section
          setResetError(null); // Reset any previous error
        } else {
          setResetError('Failed to send OTP');
        }
      } catch (err) {
        setResetError(err.response?.data?.error || 'Failed to send OTP');
      }
    } else if (otpSent && !passwordReset) {
      // Step 2: Verify OTP
      const otpString = otp.join(''); // Join OTP array into a single string
      try {
        const res = await axios.post(`${process.env.REACT_APP_API}/api/user/verify/${resetEmail}/${otpString}`);
        if (res.status === 200) {
          setPasswordReset(true); // Show new password input section
          setOtpError(null); // Reset OTP error
        } else {
          setOtpError('Invalid OTP');
        }
      } catch (err) {
        setOtpError(err.response?.data?.error || 'Invalid OTP');
      }
    } else if (passwordReset) {
      // Step 3: Reset the password
      if (newPassword !== confirmPassword) {
        setPasswordError('Passwords do not match');
        return; // Stop further processing if passwords don't match
      }

      try {
        const res = await axios.put(`${process.env.REACT_APP_API}/api/user/ForgotPassword`, {
          email: resetEmail,
          newPassword
        });

        if (res.status === 200) {
          setShowForgotPasswordModal(false); // Close the modal
          setPasswordError(null); // Reset password error
          alert('Password reset successfully!'); // Optional success message
        } else {
          setPasswordError('Failed to reset password');
        }
      } catch (err) {
        setPasswordError(err.response?.data?.error || 'Failed to reset password');
      }
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return; // Prevent non-numeric input

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`).focus(); // Focus next input field automatically
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus(); // Focus previous input field on backspace
    }
  };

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
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  if (redirectToHome) {
    return <Navigate to="/home" />;
  }
  if (redirectToAdmin) {
    return <Navigate to="/admin" />;
  }

  return (
    <div className="bg-[#f0f4f3] flex items-center justify-center  min-h-screen">
      <div className="border-2 border-black bg-[#4c867d] p-8 rounded-lg shadow-lg">
        <div className="flex min-h-full flex-col justify-center px-6 py-12  lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-20 w-auto "
              src="https://cdn.iconscout.com/icon/premium/png-256-thumb/online-certificate-3343080-2845801.png"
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
                      className="font-semibold text-green-600 hover:text-green-500"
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
                  className="flex w-full justify-center rounded-md bg-green-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              {otpSent ? "Enter OTP" : "Send OTP"}
            </h2>

            {/* Email Input (Step 1) */}
            {!otpSent && !passwordReset && (
              <div>
                <label htmlFor="resetEmail" className="block text-sm font-medium text-gray-600">
                  Enter your email
                </label>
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
                {resetError && <div className="text-red-500 text-sm text-center mt-2">{resetError}</div>}
              </div>
            )}

            {/* OTP Input (Step 2) */}
            {otpSent && !passwordReset && (
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-gray-600">
                  Enter OTP
                </label>
                <div className="flex space-x-2 mt-2">
                  {/* Create 6 input boxes for OTP */}
                  {otp.map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      id={`otp-${index}`}
                      maxLength="1"
                      value={otp[index] || ''}
                      onChange={(e) => handleOtpChange(e, index)}
                      onFocus={(e) => e.target.select()} // Auto-select the text when the box is focused
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-12 h-12 text-center text-lg border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  ))}
                </div>
                {otpError && <div className="text-red-500 text-sm text-center mt-2">{otpError}</div>}
              </div>
            )}

            {/* New Password (Step 3) */}
            {passwordReset && (
              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-600">
                  New Password
                </label>
                <input
                  type="password"
                  id="newPassword"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter new password"
                />
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-600 mt-4">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Confirm your new password"
                />
                {passwordError && <div className="text-red-500 text-sm text-center mt-2">{passwordError}</div>}
              </div>
            )}

            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={handleAction}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md"
              >
                {otpSent ? 'Verify OTP' : passwordReset ? 'Reset Password' : 'Send OTP'}
              </button>
              <button
                onClick={() => setShowForgotPasswordModal(false)}
                className="bg-gray-200 text-gray-600 px-4 py-2 rounded-md"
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

export default Login;
