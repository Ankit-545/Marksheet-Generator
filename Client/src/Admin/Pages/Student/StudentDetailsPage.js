import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaSearch } from 'react-icons/fa';  // Adding a search icon

function StudentDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData } = location.state || {}; // Get formData (courseName, semester, academicYear)

  const [studentData, setStudentData] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]); // State for filtered students
  const [searchQuery, setSearchQuery] = useState(''); // Search query state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("jwtToken");
  // Fetch students data on component mount
  useEffect(() => {
    const fetchStudentsData = async () => {
      if (!formData) return;

      setLoading(true);
      setError(null);

      try {
        
        const response = await axios.get(
          `${process.env.REACT_APP_API}/api/student/get/${formData.courseName}/${formData.academicYear}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setStudentData(response.data); // Set student data from API
        setFilteredStudents(response.data); // Initialize filteredStudents with all data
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
    navigate('/Admin/StudentProfile', {
      state: {
        student, // Passing the selected student data
        formData, // Passing formData (courseName, semester, academicYear)
      }
    });
  };

  // Handle delete all students
  // Handle delete all students
const handleDeleteAllStudents = async () => {
  try {
    // Create a payload that includes a list of student data (you can use studentId or other details)
    const studentsToDelete = studentData.map(student => ({
      studentId: student.id, // Assuming each student has an `id` field. Adjust according to your API.
      pnr: student.pnr,       // Optional, depending on your backend requirements.
      seatNo: student.seatNo, // Optional, depending on your backend requirements.
    }));

    const response = await axios.put(
      `${process.env.REACT_APP_API}/api/student/Delete/${formData.courseName}/${formData.academicYear}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: { students: studentsToDelete }, // Send the student list in the body of the DELETE request
      }
    );

    // After successful deletion, clear the student data from state
    setStudentData([]);
    setFilteredStudents([]);
    alert('All students deleted successfully');
  } catch (err) {
    console.error('Error deleting all students:', err);
    alert('Failed to delete all students');
  }
};

  // Handle search query change (searching across all fields)
  const handleSearchChange = (event) => {
    const query = event.target.value;
    setSearchQuery(query);

    // Filter students by name, pnr, or seatNo based on search query
    const filtered = studentData.filter(student =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.seatNo.toLowerCase().includes(query.toLowerCase()) ||
      student.pnr.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredStudents(filtered);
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
    <div className="container mx-auto p-6 max-w-6xl space-y-8">
      <h2 className="text-3xl font-semibold text-center text-green-600">Student Details</h2>

      {/* Course Information in Table Format */}
      <div className="bg-white p-4 shadow-lg rounded-md mb-6">
        <h3 className="text-xl font-semibold mb-4">Course Information</h3>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Course Name</th>
              <th className="border px-4 py-2">Semester</th>
              <th className="border px-4 py-2">Academic Year</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">{formData.courseName}</td>
              <td className="border px-4 py-2">{formData.semester}</td>
              <td className="border px-4 py-2">{formData.academicYear}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Search Bar and Number of Students at the Top */}
      <div className="mb-6 flex justify-between items-center">
        {/* Search Input with Icon */}
        <div className="flex items-center space-x-2 w-2/3">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by name, PRN or Seat No"
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Total Students */}
        <div className="text-lg font-medium text-gray-700">
          <strong>Total Students:</strong> {filteredStudents.length}
        </div>
      </div>

      {/* List of Students */}
      <div className="overflow-auto rounded-md border border-gray-300">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="sticky top-0 bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">PRN</th>
              <th className="border px-4 py-2">Seat No</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr
                key={index}
                className="cursor-pointer hover:bg-gray-100"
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

      {/* Action Buttons at the Bottom */}
      <div className="bg-white p-4 shadow-lg rounded-md mt-6 flex justify-between items-center">
        <div className="space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="py-2 px-4 text-white bg-gray-600 rounded-md hover:bg-gray-700 transition duration-200"
          >
            Back
          </button>

          <button
            type="button"
            onClick={handleDeleteAllStudents}
            className="py-2 px-4 text-white bg-red-600 rounded-md hover:bg-red-700 transition duration-200"
          >
            Delete All Students
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentDetailsPage;