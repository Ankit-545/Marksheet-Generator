import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUserAlt } from 'react-icons/fa';  // Import human icon for default image
import axios from 'axios';  // Import axios

function StudentProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { student, formData } = location.state || {}; // Get student and formData from state
  const [studentImage, setStudentImage] = useState(null); // State to store student image URL
  const [isDeleting, setIsDeleting] = useState(false); // State to track if deletion is in progress
  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    // If student data is available, fetch the student image from the API
    if (student && student.pnr) {
      const fetchStudentImage = async () => {
        try {
          // Axios call to fetch image from API
          const response = await axios.get(`${process.env.REACT_APP_API}/api/student/${student.pnr}/image`, { responseType: 'blob' });
          
          // If image is found
          if (response.status === 200) {
            const imageUrl = URL.createObjectURL(response.data); // Create a local URL for the image
            setStudentImage(imageUrl); // Set the image URL in the state
          } else {
            console.error('Failed to fetch image');
            setStudentImage(null); // Fallback to default image if there is an issue
          }
        } catch (error) {
          console.error('Error fetching image:', error);
          setStudentImage(null); // In case of any error, fallback to default image
        }
      };
      
      fetchStudentImage(); // Call the function to fetch the image
    }
  }, [student?.pnr]); // Only fetch image when student data is available or pnr changes

  // Function to handle empty or undefined values and show '0'
  const getValueOrZero = (value) => {
    return value != null ? value : '0'; // Return the value if it's not null/undefined, else return '0'
  };

  // Function to delete student
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setIsDeleting(true); // Set deleting state to true
      try {
        const response = await axios.put(`${process.env.REACT_APP_API}/api/student/delete/${formData?.courseName}/${formData?.academicYear}/${student.pnr}`,{},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.status === 200) {
          alert('Student deleted successfully!');
          navigate(-1); // Redirect to students list or another page after deletion
        } else {
          alert(response.data);
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        alert(error.response.data != "" ? error.response.data : "Failed to Delete Student ");
      } finally {
        setIsDeleting(false); // Reset deleting state
      }
    }
  };

  return (
    <div className="container mx-auto p-5 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Profile</h2>

      {/* First Row: Student Image and Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Student Image */}
        <div className="flex justify-center items-center">
          {studentImage ? (
            <img
              src={studentImage}
              alt="Student"
              className="rounded-full w-32 h-32 object-cover"
            />
          ) : (
            <div className="w-32 h-32 flex justify-center items-center bg-gray-300 rounded-full">
              <FaUserAlt className="text-4xl text-gray-600" />
            </div>
          )}
        </div>

        {/* Student Details */}
        <div className="space-y-4">
          <div>
            <strong className="font-semibold">Name:</strong> {getValueOrZero(student.name)}
          </div>
          <div>
            <strong className="font-semibold">PRN:</strong> {getValueOrZero(student.pnr)}
          </div>
          <div>
            <strong className="font-semibold">Examination Seat No:</strong> {getValueOrZero(student.seatNo)}
          </div>
        </div>
      </div>

      {/* Second Row: Course Info */}
      <div className="bg-white p-6 shadow rounded mb-8">
        <h3 className="text-xl font-semibold mb-4">Course Info</h3>
        <div className="space-y-4">
          <div>
            <strong className="font-semibold">Programme:</strong> {getValueOrZero(formData?.courseName)}
          </div>
          <div>
            <strong className="font-semibold">Academic Year:</strong> {getValueOrZero(formData?.academicYear)}
          </div>
        </div>
      </div>

      {/* Third Row: SGPI & CG */}
      <div className="bg-white p-6 shadow rounded mb-8">
        <h3 className="text-xl font-semibold mb-4">SGPI & CG</h3>
        
        {/* Table for SGPI and CG for each semester */}
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="border p-2 text-left">Semester</th>
              <th className="border p-2 text-left">SGPI</th>
            </tr>
          </thead>
          <tbody>
            {/* Sem 1 */}
            <tr>
              <td className="border p-2">Sem 1</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem1)}</td>
            </tr>
            {/* Sem 2 */}
            <tr>
              <td className="border p-2">Sem 2</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem2)}</td>
            </tr>
            {/* Sem 3 */}
            <tr>
              <td className="border p-2">Sem 3</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem3)}</td>
            </tr>
            {/* Sem 4 */}
            <tr>
              <td className="border p-2">Sem 4</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem4)}</td>
            </tr>
            {/* Sem 5 */}
            <tr>
              <td className="border p-2">Sem 5</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem5)}</td>
            </tr>
            {/* Sem 6 */}
            <tr>
              <td className="border p-2">Sem 6</td>
              <td className="border p-2">{getValueOrZero(student.sgpi?.sem6)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
  {/* Delete Button on the Left */}
  <button
    type="button"
    onClick={handleDelete}
    disabled={isDeleting} // Disable the button when deletion is in progress
    className={`py-1 px-5 text-white ${isDeleting ? 'bg-gray-400' : 'bg-red-600'} rounded-md hover:bg-red-700`}
  >
    {isDeleting ? 'Deleting...' : 'Delete Student'}
  </button>

  {/* Back Button on the Right */}
  <button
    type="button"
    onClick={() => navigate(-1)}
    className="py-1 px-8 text-white bg-gray-600 rounded-md hover:bg-gray-700"
  >
    Back
  </button>
</div>

    </div>
  );
}

export default StudentProfile;
