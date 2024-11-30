import React, { useState, useEffect } from 'react';
import { useFilterContext } from '../../component/FilterContext'; // Import useFilterContext hook
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook

function ShowStudentData() {
  const { selectedFilters } = useFilterContext(); // Access selected filters from the context
  const navigate = useNavigate(); // Initialize navigate function

  // Initial state for formData based on selectedFilters
  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
  });

  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  // Update formData when selectedFilters change
  useEffect(() => {
    setFormData({
      courseName: selectedFilters.course || '',
      academicYear: selectedFilters.year || '',
      semester: selectedFilters.semester || '',
    });
  }, [selectedFilters]);

  // Function to fetch student data from the API
  const fetchStudentData = async () => {
    const { courseName, academicYear, semester } = formData;

    // Validate the filters
    if (!courseName || !academicYear || !semester) {
      alert('Please select valid course, year, and semester.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API}/api/student/get/${courseName}/${academicYear}`, // Replace with your API endpoint
      );
      // Navigate to the StudentDetailsPage with fetched data
      navigate('/StudentDetailsPage', { state: { studentData: response.data } });
    } catch (err) {
      console.error('Error fetching student data:', err);
      setError('Failed to fetch student data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">View Student Details</h2>

      <div className="bg-white shadow-lg rounded-lg p-8 space-y-6">
        {/* Course Information */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="courseName">Course Name</label>
          <input
            type="text"
            id="courseName"
            name="courseName"
            value={formData.courseName}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="academicYear">Academic Year</label>
          <input
            type="text"
            id="academicYear"
            name="academicYear"
            value={formData.academicYear}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="semester">Semester</label>
          <input
            type="text"
            id="semester"
            name="semester"
            value={formData.semester}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        {/* Fetch Data Button */}
        <div className="text-center">
          <button
            type="button"
            onClick={fetchStudentData}
            className="py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Fetch Student Data
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowStudentData;
