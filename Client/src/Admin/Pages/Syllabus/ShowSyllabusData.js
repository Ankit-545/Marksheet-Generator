import React, { useState, useEffect } from 'react';
import { useFilterContext } from '../../../USER/component/FilterContext'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ShowSyllabusData() {
  const { selectedFilters } = useFilterContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFormData({
      courseName: selectedFilters.course || '',
      academicYear: selectedFilters.year || '',
      semester: selectedFilters.semester || '',
    });
  }, [selectedFilters]);

  const fetchSyllabusData = async () => {
    const { courseName, academicYear, semester } = formData;

    if (!courseName || !academicYear || !semester) {
      alert('Please select valid course, year, and semester.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        `${process.env.REACT_APP_API}/${courseName}/${academicYear}/syllabus/${semester}` ,{
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
      );

      console.log('API Response:', response.data);

      // Pass data to SyllabusDetailsPage
      navigate('/Admin/SyllabusDetailsPage', {
        state: {
          syllabusData: response.data,
          courseName,
          academicYear,
          semester,
        },
      });
    } catch (err) {
      console.error('Error fetching syllabus data:', err);
      setError('Failed to fetch syllabus data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">View Syllabus Details</h2>

      <div className="bg-white shadow-lg rounded-lg p-8 space-y-6">
        {/* Display selected course, year, and semester */}
        <div>
          <label className="block text-lg font-medium text-gray-700 mb-2">Course Name:</label>
          <input
            type="text"
            value={formData.courseName}
            readOnly
            className="block w-full p-3 bg-gray-200 rounded-md"
          />
        </div>
        <div>
          <label className="block text-lg font-medium text-gray-700 mb-2">Academic Year:</label>
          <input
            type="text"
            value={formData.academicYear}
            readOnly
            className="block w-full p-3 bg-gray-200 rounded-md"
          />
        </div>
        <div>
          <label className="block text-lg font-medium text-gray-700 mb-2">Semester:</label>
          <input
            type="text"
            value={formData.semester}
            readOnly
            className="block w-full p-3 bg-gray-200 rounded-md"
          />
        </div>

        {/* Fetch button */}
        <div className="text-center">
          <button
            type="button"
            onClick={fetchSyllabusData}
            className="py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Fetch Syllabus Data
          </button>
        </div>

        {/* Error and Loading */}
        {error && <p className="text-red-600 text-center">{error}</p>}
        {loading && <p className="text-gray-500 text-center">Loading...</p>}
      </div>
    </div>
  );
}

export default ShowSyllabusData;
