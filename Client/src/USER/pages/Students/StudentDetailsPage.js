import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function StudentDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData } = location.state || {}; // Get formData (courseName, semester, academicYear)

  const [studentData, setStudentData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch students data on component mount
  useEffect(() => {
    const fetchStudentsData = async () => {
      if (!formData) return;

      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API}/api/student/get/${formData.courseName}/${formData.academicYear}/${formData.semester}`
        );
        setStudentData(response.data); // Set student data from API
      } catch (err) {
        setError('Failed to fetch student data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentsData();
  }, [formData]);

  // Handle student click
  const handleStudentClick = (student) => {
    navigate('/StudentProfile', {
      state: {
        student, // Passing the selected student data
        formData, // Passing formData (courseName, semester, academicYear)
      }
    });
  };

  // Handle delete all students
  const handleDeleteAllStudents = async () => {
    try {
      await axios.delete(`${process.env.REACT_APP_API}/api/student/delete/all/${formData.courseName}/${formData.academicYear}/${formData.semester}`);
      // After successful deletion, clear the student data from state
      setStudentData([]);
      alert('All students deleted successfully');
    } catch (err) {
      console.error('Error deleting all students:', err);
      alert('Failed to delete all students');
    }
  };

  // Display loading or error states
  if (loading) {
    return <p className="text-center text-gray-500">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!studentData.length) {
    return <p className="text-center text-gray-500">No student data available.</p>;
  }

  return (
    <div className="container mx-auto p-8 max-w-6xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Details</h2>

      {/* Display Course Information */}
      <div className="bg-white p-6 shadow rounded mb-8">
        <h3 className="text-2xl font-semibold mb-4">Course Information</h3>
        <p><strong>Course Name:</strong> {formData.courseName}</p>
        <p><strong>Semester:</strong> {formData.semester}</p>
        <p><strong>Academic Year:</strong> {formData.academicYear}</p>
      </div>

      {/* List of Students */}
      <div className="overflow-auto" style={{ maxHeight: '50vh', border: '1px solid #ddd', borderRadius: '8px' }}>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="sticky top-0 bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">PRN</th>
              <th className="border px-4 py-2">Seat No</th>
            </tr>
          </thead>
          <tbody>
            {studentData.map((student, index) => (
              <tr
                key={index}
                className="even:bg-gray-50 cursor-pointer hover:bg-gray-100"
                onClick={() => handleStudentClick(student)}
              >
                <td className="border px-4 py-2">{student.name}</td>
                <td className="border px-4 py-2">{student.pnr}</td>
                <td className="border px-4 py-2">{student.seatNo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Buttons */}
      <div className="text-center mt-4">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="py-1 px-5 text-white bg-gray-600 rounded-md hover:bg-gray-700 mr-4"
        >
          Back
        </button>

        {/* Delete All Students Button */}
        <button
          type="button"
          onClick={handleDeleteAllStudents}
          className="py-1 px-5 text-white bg-red-600 rounded-md hover:bg-red-700"
        >
          Delete All Students
        </button>
      </div>
    </div>
  );
}

export default StudentDetailsPage;
