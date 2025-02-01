import React, { useState, useEffect } from 'react';
import axios from 'axios'; // For making API requests
import { useParams } from 'react-router-dom'; // For extracting parameters from the route
import { useFilterContext } from '../../../USER/component/FilterContext'; // Importing the FilterContext

function GiveAccess() {
  const { selectedFilters } = useFilterContext(); // Access selected filters from the context
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  // Extracting course name, academic year, and semester from the URL parameters using useParams hook
  const { courseName: urlCourseName, academicYear: urlAcademicYear, semester: urlSemester } = useParams();

  // Initializing formData with the selected filters from the context or URL params
  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || urlCourseName || '',
    academicYear: selectedFilters.year || urlAcademicYear || '',
    semester: selectedFilters.semester || urlSemester || '',
  });

  // Effect to update formData when selectedFilters change
  useEffect(() => {
    if (selectedFilters.course && selectedFilters.year && selectedFilters.semester) {
      setFormData({
        ...formData,
        courseName: selectedFilters.course,
        academicYear: selectedFilters.year,
        semester: selectedFilters.semester,
      });
    }
  }, [selectedFilters]); // Runs when selectedFilters change

  // Set the default date as today when the component mounts
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
    setStartDate(today); // Set today's date as the default start date
    setEndDate(today); // Optionally set the same date for the end date
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!startDate || !startTime || !endDate || !endTime) {
      setMessage('Please fill in all fields');
      return;
    }

    // Combine the selected date and time to form LocalDateTime format
    const formattedStartDateTime = `${startDate}T${startTime}:00`;
    const formattedEndDateTime = `${endDate}T${endTime}:00`;

    try {
      // Send the data to the backend to compute marks with start and end date-time
      const response = await axios.post(
        `/api/student/computeMarks/${formData.courseName}/${formData.academicYear}/${formData.semester}/${formattedStartDateTime}/${formattedEndDateTime}`
      );

      setMessage('Access granted successfully!');
    } catch (error) {
      setMessage('Error granting access');
      console.error(error);
    }
  };

  const today = new Date().toISOString().split('T')[0]; // Get today's date for min date restriction

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Give User Access</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Fields Container using Flexbox */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Course Name Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Course Name</label>
              <input
                type="text"
                value={formData.courseName || ''}
                readOnly
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
              />
            </div>

            {/* Academic Year Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Academic Year</label>
              <input
                type="text"
                value={formData.academicYear || ''}
                readOnly
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
              />
            </div>

            {/* Semester Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Semester</label>
              <input
                type="text"
                value={formData.semester || ''}
                readOnly
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
              />
            </div>
          </div>

          {/* Date and Time Fields Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Start Date Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
                min={today} // Prevent selecting past dates
              />
            </div>

            {/* Start Time Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
              />
            </div>

            {/* End Date Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
                min={today} // Prevent selecting past dates
              />
            </div>

            {/* End Time Field */}
            <div className="flex flex-col">
              <label className="block text-sm font-medium">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-6">
            <button type="submit" className="bg-green-600 text-white p-3 rounded-md w-full sm:w-auto">
              Submit
            </button>
          </div>
        </form>

        {/* Message Display */}
        {message && <p className="mt-4 text-sm text-red-500 text-center">{message}</p>}
      </div>
    </div>
  );
}

export default GiveAccess;
