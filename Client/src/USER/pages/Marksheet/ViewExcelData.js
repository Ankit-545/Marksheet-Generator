import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewExcelData = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const api = process.env.REACT_APP_API;

  const { excelData, courseName, academicYear, semester, subjectCode, selectedDataType } = location.state || {};

  // State for loading, errors, OTP, and modal
  const [loading, setLoading] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(false);
  const [error, setError] = useState(null);
  const [otpSent, setOtpSent] = useState(false); // Track OTP sent status
  const [otp, setOtp] = useState(["", "", "", "", "", ""]); // Store OTP entered by the user
  const [isOtpVerified, setIsOtpVerified] = useState(false); // Whether OTP is verified
  const [otpError, setOtpError] = useState(null); // Error for OTP validation
  const [timer, setTimer] = useState(60); // Timer for 1 minute
  const [progress, setProgress] = useState(100); // Progress bar (in percentage)
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false); // Modal state

  const email = localStorage.getItem('userEmail');

  useEffect(() => {
    let interval;
    if (otpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
        setProgress((prev) => Math.max(0, (prev - (100 / 60))));
      }, 1000);
    }

    // Clear interval when timer reaches 0 or OTP is verified
    if (timer === 0 || isOtpVerified) {
      clearInterval(interval);
    }

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [otpSent, timer, isOtpVerified]);

  // Send OTP to the user
  const sendOtp = async () => {
    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `${api}/api/user/send/${email}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        setOtpSent(true);
        setTimer(60); // Reset timer to 60 seconds
        setProgress(100); // Reset progress bar
        setIsOtpModalOpen(true); // Open OTP modal
    
      } else {
        setError("Failed to send OTP. Please try again.");
        alert(response.data);
      }
    } catch (error) {
      setError("Failed to send OTP. Please try again.");
      alert("Error: " + error.message);
    }
  };

  // Handle OTP verification
  const handleVerifyOtp = async () => {
    const otpString = otp.join(""); // Join the OTP array to form the full OTP string
    if (!otpString) {
      setOtpError("Please enter the OTP.");
      return;
    }
  
    const token = localStorage.getItem('jwtToken');
  
    // Function to perform the OTP verification
    const verifyOtp = async () => {
      try {
        const response = await axios.post(
          `${api}/api/user/verify/${email}/${otpString}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
  
        if (response.status === 200) {
          setIsOtpVerified(true);
          setOtpError(null); // Clear any previous OTP error
          handleSubmit(); // Proceed with submission
         
        } else {
          setOtpError("Invalid OTP. Please try again.");
          alert(response.data);
        }
      } catch (error) {
        setOtpError("Error verifying OTP. Please try again.");
        alert("Error: " + error.message);
      }
    };
  
    // Call the verifyOtp function twice
    await verifyOtp();  
  };

const handleSubmit = async () => {
  setLoading(true);

  

  if (!isOtpVerified) {
    if (!otpSent) {
      sendOtp();
    }
    return;
  }

  setLoading(true);
  setError(null);
  setShowLoadingScreen(true);

  try {
    const payload = formatDataForSubmission();
    payload.selectedDataType = selectedDataType;
    const token = localStorage.getItem('jwtToken');
    console.log("Payload:", payload);
    const response = await axios.post(
      `${api}/api/student/save/${courseName}/${academicYear}/${semester}/${subjectCode}/${selectedDataType}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      setShowLoadingScreen(false);
      navigate(-1);
    } else {
      setShowLoadingScreen(false);
      alert(response.data);
    }
  } catch (error) {
    setError("Error submitting data. Please try again.");
    setShowLoadingScreen(false);
    console.error("Error submitting data:", error);
  } finally {
    setLoading(false);
  }
};

  const handleBack = () => {
    navigate(-1); // Navigate to the previous page
  };

  const formatDataForSubmission = () => {
    
      if (!excelData) return [];
      const data = excelData.slice(1).filter(row => row.some(cell => cell));
    console.log("Processed Data:", data);

    return data.map((row) => {
      let temp = 0;
      let pnr, applied ,name, seatNo, theory, practical, internal;

      // Conditionally destructure based on selectedDataType
      switch (selectedDataType) {
        case "theory":
          [pnr, applied, name, seatNo, theory] = row; // Destructure with only relevant values
          temp = theory;
          break;
        case "practical":
          [pnr, applied, name, seatNo, practical] = row; // Destructure with only relevant values
          temp = practical;
          break;
        case "internal":
          [pnr, applied, name, seatNo, internal] = row; // Destructure with only relevant values
          temp = internal;
          break;
        default:
          [pnr, applied, name, seatNo, theory, practical, internal] = row; // Default destructuring
          temp = 0; // Default temp value
          break;
      }

      // Return the formatted data
      return {
        pnr: pnr || "-",
        seatNo: seatNo || "-",
        
        name: name || "-",
        academicYear: academicYear || "-",
        sem: {},
        marks: [
          {
            applied: applied || "-",
            [selectedDataType]: temp || 0, // Default to 0 if temp is not set
          },
        ],
      };
    });
  };

  if (!excelData) {
    return (
      <div className="container mx-auto p-6 max-w-5xl">
        <h2 className="text-3xl font-extrabold text-center text-red-600 mb-8">No Data Available</h2>
        <p className="text-center text-lg text-gray-600 mb-6">
          Please upload valid Excel data from the previous page.
        </p>
        <button
          onClick={handleBack}
          className="block mx-auto px-6 py-2 bg-green-600 text-white rounded-md shadow hover:bg-green-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const totalStudents = excelData ? excelData.length - 1 : 0; // Exclude header row

  return (
    <div className="container mx-auto p-6 max-w-5xl bg-gray-50 min-h-screen overflow-hidden">
      <h2 className="text-3xl font-extrabold text-center text-green-600 mb-6">View Syllabus Data</h2>

      <div className="mb-6 bg-white shadow-md rounded-lg p-6 text-lg leading-relaxed">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Course Information</h3>
        <table className="min-w-full table-auto border-collapse">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Course Name</td>
              <td className="border px-4 py-2">{courseName}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Academic Year</td>
              <td className="border px-4 py-2">{academicYear}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Semester</td>
              <td className="border px-4 py-2">{semester}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Subject Code</td>
              <td className="border px-4 py-2">{subjectCode || "Subject not available"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="relative bg-white shadow-lg rounded-lg p-4 mb-6">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 text-base">
            <thead>
              <tr className="bg-gray-200 sticky top-0">
                {excelData[0].map((header, index) => (
                  <th
                    key={index}
                    className="border border-gray-400 p-3 text-left font-semibold text-sm"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {excelData.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex} className="even:bg-gray-50">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="border border-gray-400 p-3 text-sm">
                      {cell || "0"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={handleBack}
          className="px-6 py-2 bg-gray-600 text-white rounded-md shadow hover:bg-gray-700"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className={`px-6 py-2 text-white rounded-md shadow ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
          disabled={loading}
        >
         
          {loading ? "Loading..." : "Verify OTP &  Submit"}
        </button>
      </div>

      {/*Loading Screen */}
      {showLoadingScreen && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div className="border-4 border-t-4 border-white rounded-full w-16 h-16 animate-spin"></div>
  </div>
)}



      {/* OTP Modal */}
      {otpSent && isOtpModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96 max-w-md transform transition-all duration-300">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Enter OTP</h3>
            <div className="flex justify-between mb-4">
            {otp.map((digit, index) => (
  <input
    key={index}
    type="text"
    value={digit}
    onChange={(e) => {
      const newOtp = [...otp];
      newOtp[index] = e.target.value.slice(0, 1); // Allow only 1 digit
      setOtp(newOtp);
      if (e.target.value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus(); // Focus on next input
      }
    }}
    onKeyDown={(e) => {
      if (e.key === "Backspace" && !otp[index]) {
        // If Backspace is pressed and the current box is empty, focus on the previous input
        if (index > 0) {
          document.getElementById(`otp-${index - 1}`).focus();
        }
      }
    }}
    id={`otp-${index}`}
    maxLength="1"
    className="w-12 h-12 text-center text-xl border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
  />
))}

            </div>
            {otpError && (
              <div className="flex items-center text-red-500 text-sm mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 6L6 18M6 6l12 12"
                  />
                </svg>
                {otpError}
              </div>
            )}

            {/* Progress Bar */}
            <div className="relative pt-2 mb-4">
              <div className="absolute top-0 left-0 w-full h-2 bg-gray-200 rounded-full"></div>
              <div
                className="absolute top-0 left-0 h-2 bg-green-500 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Timer */}
            <div className="text-center text-xl mb-4">
              <span>{timer} seconds remaining</span>
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleVerifyOtp}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                {isOtpVerified ? 'Submit' : 'Verify OTP'}
              </button>
              <button
                onClick={() => {
                  loading && setLoading(false);
                  setOtpSent(false);
                  setIsOtpModalOpen(false); // Close OTP modal
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Cancel
                
              </button>
              <button
                onClick={() => {
                  setOtpSent(false);
                  sendOtp(); // Resend OTP
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Resend OTP
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
};

export default ViewExcelData;
