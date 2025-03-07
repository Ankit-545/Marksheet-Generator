import React, { useState, useEffect } from "react";
import axios from "axios";  // Import axios for API calls
import { useFilterContext } from "../../component/FilterContext";  // Assuming context provides selected filters

function ComputeMarks() {
  // Accessing selected filters (or other pre-selected data)
  const { selectedFilters } = useFilterContext();
  
  // State to hold the marks and result message
  const [marksData, setMarksData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
    marks: '',  // Field for entered marks
  });
  const [resultMessage, setResultMessage] = useState("");  // To store the response message from the backend
  const [loading, setLoading] = useState(false);  // To show loading indicator while waiting for the API response

  // Effect to update `marksData` when selectedFilters change
  useEffect(() => {
    if (selectedFilters.course && selectedFilters.year && selectedFilters.semester) {
      setMarksData((prevData) => ({
        ...prevData,
        courseName: selectedFilters.course,
        academicYear: selectedFilters.year,
        semester: selectedFilters.semester,
      }));
    }
  }, [selectedFilters]);

  // Function to handle the API call
  const computeMarks = async () => {
    setLoading(true);  // Show loading while API is being called
    setResultMessage("");  // Clear previous result message

    try {
      const token = localStorage.getItem('jwtToken');  // Get the JWT token from localStorage

      // Make the API call to compute marks
      const response = await axios.post(
        `http://localhost:8090/api/student/computeMarks/${marksData.courseName}/${marksData.academicYear}/${marksData.semester}`,{},
        {
          headers: {
            Authorization: `Bearer ${token}`,  // Add authorization header if needed
          },
        }
      );

      // Handle response message
      if (response.data) {
        setResultMessage(response.data.message || "Marks computed successfully.");
      } else {
        setResultMessage("Error: No data returned from the server.");
      }
    } catch (err) {
      console.error("Error computing marks:", err);
      setResultMessage("Failed to compute marks. Please try again.");
    } finally {
      setLoading(false);  // Hide loading spinner after API call is done
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl h-screen overflow-y-auto">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Compute Marks</h2>

      <div className="bg-white shadow-lg rounded-lg p-6">
        {/* Displaying pre-filled data */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Course Name</label>
          <input
            type="text"
            value={marksData.courseName}
            readOnly
            className="w-full bg-gray-100 p-3 rounded-md border"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Academic Year</label>
          <input
            type="text"
            value={marksData.academicYear}
            readOnly
            className="w-full bg-gray-100 p-3 rounded-md border"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Semester</label>
          <input
            type="text"
            value={marksData.semester}
            readOnly
            className="w-full bg-gray-100 p-3 rounded-md border"
          />
        </div>

      

        {/* Loading indicator */}
        {loading && <p className="text-center text-gray-500">Computing...</p>}

        {/* Computed Marks Result */}
        {resultMessage && (
          <div className="mb-6 mt-4 text-center text-lg font-semibold">
            <p className="text-gray-700">{resultMessage}</p>
          </div>
        )}

        {/* Compute button */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={computeMarks}  // Call computeMarks function on button click
            disabled={loading}
            className={`py-2 px-4 text-white bg-green-600 rounded-md hover:bg-green-700 ${
              loading ? "cursor-not-allowed opacity-50" : ""
            }`}
          >
            Compute Marks
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComputeMarks;
