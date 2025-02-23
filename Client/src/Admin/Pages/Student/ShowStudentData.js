import React, { useState, useEffect } from 'react';
import { useFilterContext } from '../../../USER/component/FilterContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ShowStudentData() {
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

  const fetchStudentData = async () => {
    const { courseName, academicYear, semester } = formData;

    if (!courseName || !academicYear || !semester) {
      alert('Please select valid course, year, and semester.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(`${process.env.REACT_APP_API}/api/student/get/${courseName}/${academicYear}/${semester}`,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response);
      const filteredData = response.data.map(student => ({
        ID : student.studentId,
        name: student.name,
        prnNumber: student.pnr,
        SeatNo : student.seatNo,
        academicYear : student.academicYear,
        Sem  : student.sem
       
      
        


      }));
      navigate('/Admin/StudentDetailsPage', { state: { studentData: filteredData  , formData : formData} });
      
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

        <div className="text-center">
          <button
            type="button"
            onClick={fetchStudentData}
            disabled={loading}
            className={`py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Fetching...' : 'Fetch Student Data'}
          </button>
          {error && <p className="text-red-500 text-center mt-2">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default ShowStudentData;