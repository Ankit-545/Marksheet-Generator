import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseDataForm = () => {
  const [year, setYear] = useState('');
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const api = process.env.REACT_APP_API ;

  // Set default year on component load
  useEffect(() => {
    const currentYear = new Date().getFullYear();
    const nextYear = (currentYear + 1).toString().slice(-2); // Get last two digits of next year
    setYear(`${currentYear}-${nextYear}`);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setError('');
    setSuccess('');

    if (!courseName || !courseCode) {
      setError('Please fill out all fields correctly.');
      setLoading(false);
      return;
    }

    const formData = {
      name: courseName,
      courseCode,
      academicYear: year,
    };

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(`${api}/api/courses/create`, formData, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          
        },
      });

      setSuccess('Course created successfully!');
      console.log('Form submitted successfully:', response.data);

      // Reset form
      setCourseName('');
      setCourseCode('');
    } catch (err) {
      console.error('Error submitting form:', err);
      setError(err.response?.data || 'There was an issue with the request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Reset error on input change
  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 space-y-6">
        <h2 className="text-2xl font-semibold text-center text-green-600 mb-8">Create Course</h2>

        {success && <p className="text-green-500 text-sm text-center mb-4">{success}</p>}

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="year" className="block text-lg font-medium text-gray-700 mb-2">
              Year
            </label>
            <input
              id="year"
              type="text"
              value={year}
              onChange={handleInputChange(setYear)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Year"
              disabled // Make the year field read-only
            />
          </div>

          <div className="mb-6">
            <label htmlFor="courseName" className="block text-lg font-medium text-gray-700 mb-2">
              Course Name
            </label>
            <input
              id="courseName"
              type="text"
              value={courseName}
              onChange={handleInputChange(setCourseName)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Course Name"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="courseCode" className="block text-lg font-medium text-gray-700 mb-2">
              Course Code
            </label>
            <input
              id="courseCode"
              type="text"
              value={courseCode}
              onChange={handleInputChange(setCourseCode)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Course Code"
              required
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-md hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseDataForm;
