import React, { useState } from 'react';
import axios from 'axios';

const CourseDataForm = () => {
  const [year, setYear] = useState('');
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const api = process.env.REACT_APP_API;

  const yearRegex = /^\d{4}-\d{2}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setError('');
    setSuccess('');

    if (!year || !yearRegex.test(year)) {
      setError('Please enter a valid year in the format YYYY-YY (e.g., 2023-24).');
      setLoading(false);
      return;
    }

    if (!courseName || !courseCode) {
      setError('Please fill out all fields correctly.');
      setLoading(false);
      return;
    }

    const formData = {
      name: courseName,
      courseCode: courseCode,
      academicYear: year,
    };

    try {
      const response = await axios.post(`http://localhost:8090/api/courses/create`, formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      setSuccess('Course created successfully!');
      console.log('Form submitted successfully:', response.data);

      setYear('');
      setCourseName('');
      setCourseCode('');
    } catch (err) {
      console.error('Error submitting form:', err);
      setError(err.response?.data || 'There was an issue with the request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 space-y-6">
        <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Create Course</h2>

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
              onChange={(e) => setYear(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Year (e.g., 2023-24)"
              required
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
              onChange={(e) => setCourseName(e.target.value)}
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
              onChange={(e) => setCourseCode(e.target.value)}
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