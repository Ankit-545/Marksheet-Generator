import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import { useParams } from 'react-router-dom'; 
import { useFilterContext } from '../../../USER/component/FilterContext'; 

function GiveAccess() {
  const { selectedFilters } = useFilterContext(); 
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); 

  const { courseName: urlCourseName, academicYear: urlAcademicYear, semester: urlSemester } = useParams();

  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || urlCourseName || '',
    academicYear: selectedFilters.year || urlAcademicYear || '',
    semester: selectedFilters.semester || urlSemester || '',
  });

  useEffect(() => {
    if (selectedFilters.course && selectedFilters.year && selectedFilters.semester) {
      setFormData({
        ...formData,
        courseName: selectedFilters.course,
        academicYear: selectedFilters.year,
        semester: selectedFilters.semester,
      });
    }
  }, [selectedFilters]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setStartDate(today);
    setEndDate(today);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!startDate || !startTime || !endDate || !endTime) {
      setMessage('Please fill in all fields');
      return;
    }

    const formattedStartDateTime = `${startDate}T${startTime}:00`;
    const formattedEndDateTime = `${endDate}T${endTime}:00`;
    const api = process.env.REACT_APP_API;

    setIsLoading(true);
    setMessage(''); // Clear previous message

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `${api}/api/student/computeMarks/${formData.courseName}/${formData.academicYear}/${formData.semester}/${formattedStartDateTime}/${formattedEndDateTime}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage('Access granted successfully!');
    } catch (error) {
      const errorMsg = error?.response?.data?.message || 'Error granting access';
      setMessage(errorMsg);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0]; 

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-green-600 text-center">Give User Access</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Fields Container using Flexbox */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Course Name</label>
              <input
                type="text"
                value={formData.courseName || ''}
                readOnly
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
              />
            </div>

            <div className="flex flex-col">
              <label className="block text-sm font-medium">Academic Year</label>
              <input
                type="text"
                value={formData.academicYear || ''}
                readOnly
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
              />
            </div>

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
            <div className="flex flex-col">
              <label className="block text-sm font-medium">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
                min={today} 
              />
            </div>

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

            <div className="flex flex-col">
              <label className="block text-sm font-medium">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-2 p-2 border border-gray-300 rounded-md w-full"
                required
                min={today} 
              />
            </div>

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
            <button
              type="submit"
              className={`${
                isLoading ? 'bg-gray-500 cursor-not-allowed' : 'bg-green-600'
              } text-white p-3 rounded-md w-full sm:w-auto`}
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>

        {/* Message Display */}
        {message && (
          <p className={`mt-4 text-sm ${message.includes('Error') ? 'text-red-500' : 'text-green-500'} text-center`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default GiveAccess;
