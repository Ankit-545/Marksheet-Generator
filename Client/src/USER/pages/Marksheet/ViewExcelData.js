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

      const response = await axios.post(
        `${api}/api/student/save/${courseName}/${academicYear}/${semester}/${subjectCode}`,
        payload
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
      <div className="container mx-auto p-6 max-w-4xl">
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

  return (
    <div className="container mx-auto p-6 max-w-4xl h-screen overflow-y-auto">
      <h2 className="text-3xl font-extrabold text-center text-blue-600 mb-6">View Syllabus Data</h2>

      {/* Metadata Section */}
      <div className="mb-6 bg-white shadow p-6 rounded-lg text-lg leading-relaxed">
        <p>
          <strong>Course:</strong> {courseName}
        </p>
        <p>
          <strong>Academic Year:</strong> {academicYear}
        </p>
        <p>
          <strong>Semester:</strong> {semester}
        </p>
        <p>
          <strong>Subject Code:</strong> {subjectCode ? subjectCode : "Subject not available"}
        </p>
      </div>

      {/* Render Excel Data */}
      <div className="relative bg-white shadow-lg rounded-lg p-4 mb-6 max-h-[400px] overflow-y-auto">
        <table className="table-auto w-full border-collapse border border-gray-300 text-base">
          <thead>
            <tr className="bg-gray-200 sticky top-0">
              {excelData[0].map((header, index) => (
                <th
                  key={index}
                  className="border border-gray-400 p-2 text-left font-semibold text-sm"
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
                  <td key={cellIndex} className="border border-gray-400 p-2 text-sm">
                    {cell || "0"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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
          className={`px-6 py-2 text-white rounded-md shadow ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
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