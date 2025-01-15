import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewExcelData = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const api = process.env.REACT_APP_API;

  const { excelData, courseName, academicYear, semester, subjectCode } = location.state || {};

  // State for loading and errors
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Format data for submission
  const formatDataForSubmission = () => {
    if (!excelData) return [];

    const headers = excelData[0];
    const data = excelData.slice(1);

    const formattedData = data
      .filter(row => row.some(cell => cell !== null && cell !== "")) // Filter out empty rows
      .map((row) => {
        const [pnr, name, theory, practical, internal, seatNo] = row;

        // Return the desired format
        return {
          pnr: pnr || "-", // Fallback to "-" if value is missing
          seatNo: seatNo || "-",
          name: name || "-",
          academicYear: academicYear || "-",
          sem: semester || "-",
          marks: [
            {
              theory: theory || "0", // Fallback to "-" if value is missing
              practical: practical || "0",
              internal: internal || "0",
            },
          ],
        };
      });

    return formattedData;
  };

  // Handle submit functionality
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      const payload = formatDataForSubmission();
      console.log("Payload : "+payload)
      // Log the payload to console before submitting
      console.log("Formatted Payload:", JSON.stringify(payload, null, 2));
const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `${api}/api/student/save/${courseName}/${academicYear}/${semester}/${subjectCode}`,
        payload,{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        alert("Data has been submitted successfully!");
        console.log("Server Response:", response.data);
        navigate(-1); // Navigate to the previous page after successful submission
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting data:", error.response || error.message || error);
      setError("Failed to submit data. Please check your server connection.");
    } finally {
      setLoading(false);
    }
  };

  // Handle back navigation
  const handleBack = () => {
    navigate(-1); // Navigate to the previous page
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
          className="block mx-auto px-6 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Calculate the total number of students
  const totalStudents = excelData ? excelData.length - 1 : 0; // Exclude header row

  return (
    <div className="container mx-auto p-6 max-w-5xl bg-gray-50">
      <h2 className="text-3xl font-extrabold text-center text-blue-600 mb-6">View Syllabus Data</h2>

      {/* Course Information Section (Table format) */}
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

      {/* Total Students Section */}
      <div className="mb-6 bg-white shadow-md rounded-lg p-6 text-lg leading-relaxed">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Total Number of Students</h3>
        <p className="text-lg font-medium text-gray-700">{totalStudents} students</p>
      </div>

      {/* Render Excel Data Section */}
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

      {/* Buttons Section */}
      <div className="flex justify-between mt-6">
        <button
          onClick={handleBack}
          className="px-6 py-2 bg-gray-600 text-white rounded-md shadow hover:bg-gray-700"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`px-6 py-2 text-white rounded-md shadow ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
};

export default ViewExcelData;
