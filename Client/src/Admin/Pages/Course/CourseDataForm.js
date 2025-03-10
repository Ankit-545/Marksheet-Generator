import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useFilterContext } from '../../../USER/component/FilterContext'; 

const CourseDataForm = () => {
  const [year, setYear] = useState('');
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleteSuccess, setDeleteSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]); // New state for courses
  const [totalCourses, setTotalCourses] = useState(0); // New state for total number of courses
  const api = process.env.REACT_APP_API;
  const { selectedFilters } = useFilterContext(); 


    const [formData, setFormData] = useState({
       courseName: selectedFilters.course || '',
       academicYear: selectedFilters.year || ''
     });
  
     useEffect(() => {
         setFormData({
           courseName: selectedFilters.course || '',
           academicYear: selectedFilters.year || ''
         });
       }, [selectedFilters]);

  // Set default year on component load
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        const response = await axios.get(`${api}/api/courses/name`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log('Fetched Courses:', response.data);
        setCourses(response.data); // Assuming response data is the list of courses
        setTotalCourses(response.data.length); // Set total courses count
      } catch (err) {
        console.error('Error fetching courses:', err);
        setError('Failed to fetch courses.');
      }
    };
  
    fetchCourses();
  }, [api]);
  
  // Handle course deletion
  const handleDelete = async () => {
    setDeleteError('');
    setDeleteSuccess('');
    try {
      const token = localStorage.getItem('jwtToken');
      await axios.delete(`${api}/api/courses/Delete/${formData.courseName}/${formData.academicYear}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDeleteSuccess('Course deleted successfully!');

      // Re-fetch courses after deletion
      const updatedResponse = await axios.get(`${api}/api/courses/name`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(updatedResponse.data);
      setTotalCourses(updatedResponse.data.length);
    } catch (err) {
      console.error('Error deleting course:', err);
      setDeleteError(err.response.data);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    setError('');
    setSuccess('');
  
    // Validate Year field for the format YYYY-YY
    const yearPattern = /^\d{4}-\d{2}$/;
    if (!year || !year.match(yearPattern)) {
      setError('Please enter a valid year in the format YYYY-YY.');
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
      // Re-fetch courses after successful submission
      const updatedResponse = await axios.get(`${api}/api/courses/name`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(updatedResponse.data);
      setTotalCourses(updatedResponse.data.length);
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
    <div className="flex flex-col items-center justify-center min-h-screen  py-6 px-4 sm:px-6 lg:px-8">
      {/* Create Course Card */}
      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-8 space-y-6 mb-8">
        <h2 className="text-2xl font-semibold text-center text-green-600 mb-8">Create Course</h2>

        {success && <p className="text-green-500 text-sm text-center mb-4">{success}</p>}

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} >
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
      placeholder="YYYY-YY"
      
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
      className={`w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-md hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {loading ? 'Submitting...' : 'Submit'}
    </button>
  </div>
</form>

      </div>

      

      {/* Display All Courses Card */}
      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-8 space-y-6">
        <h2 className="text-2xl font-semibold text-center text-green-600 mb-4">Delete Course </h2>
        
        {deleteSuccess && <p className="text-green-500 text-sm text-center mb-4">{deleteSuccess}</p>}

        {deleteError && <p className="text-red-500 text-sm text-center mb-4">{deleteError}</p>}
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Course Name</label>
            <input
              type="text"
              value={formData.courseName}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Academic Year</label>
            <input
              type="text"
              value={formData.academicYear}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>
          <div className="flex justify-center">
    <button
      type="submit"
      disabled={loading}
      onClick={handleDelete}
      className={`w-full py-3 px-6 bg-red-600 text-white font-semibold rounded-md hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 text-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >

      {loading ? 'Deleting...' : 'Delete'}
    </button>
  </div>
      </div>
    </div>
  );
};

export default CourseDataForm;
