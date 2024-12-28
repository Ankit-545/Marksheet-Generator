import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function StudentProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { student, formData } = location.state || {}; // Get student and formData from state

  if (!student) {
    return <p>No student data provided.</p>;
  } 

  // Function to handle empty or undefined values and show '0'
  const getValueOrZero = (value) => {
    return value != null ? value : '0'; // Return the value if it's not null/undefined, else return '0'
  };

  return (
    <div className="container mx-auto p-5 max-w-6xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Profile</h2>

      {/* Student Info Section in Table Format */}
      <div className="bg-white p-2 shadow rounded mb-8" >
        <h3 className="text-xl font-semibold mb-4">Student Info</h3>
        <table className="min-w-full border-collapse border border-gray-300" >
          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Programme</td>
              <td className="border p-2">B.Sc. (Information Technology)</td>
              <td className="border p-2 font-semibold">Semester</td>
              <td className="border p-2">{getValueOrZero(formData.semester)}</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">PRN</td>
              <td className="border p-2">{getValueOrZero(student.pnr)}</td>
              <td className="border p-2 font-semibold">Academic Year</td>
              <td className="border p-2">{getValueOrZero(formData.academicYear)}</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Examination Seat No.</td>
              <td className="border p-2">{getValueOrZero(student.seatNo)}</td>
              <td className="border p-2 font-semibold">Name of the Student</td>
              <td className="border p-2">{getValueOrZero(student.name)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Marks Table */}
      <div className="overflow-auto" style={{ maxHeight: '40vh', border: '1px solid #ddd', borderRadius: '8px' }}>
       {/* <h3 className="text-xl font-semibold text-center mb-4">Marksheet</h3>*/}
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="sticky top-0 bg-gray-100">
            <tr>
              <th className="border p-3" rowSpan="2">Subject Code</th>
              <th className="border p-3" rowSpan="2">Subject Name</th>
              <th className="border p-3" rowSpan="2">Applied in MM/YY</th>
              <th className="border p-3" colSpan="3">Internal Examination</th>
              <th className="border p-3" colSpan="3">Semester End Examination</th>
              <th className="border p-3" rowSpan="2">Total Marks</th>
              <th className="border p-3" rowSpan="2">Grade</th>
              <th className="border p-3" rowSpan="2">Grade Point (G)</th>
              <th className="border p-3" rowSpan="2">Total Credit (C)</th>
              <th className="border p-3" rowSpan="2">CG = C*G</th>
            </tr>
            <tr>
              <th className="border p-3">Max</th>
              <th className="border p-3">Min</th>
              <th className="border p-3">Obtained</th>
              <th className="border p-3">Max</th>
              <th className="border p-3">Min</th>
              <th className="border p-3">Obtained</th>
            </tr>
          </thead>
          <tbody>
            {student.marks?.map((mark, index) => (
              <tr key={index}>
                <td className="border p-3">{getValueOrZero(mark.subjectCode)}</td>
                <td className="border p-3">{getValueOrZero(mark.subject)}</td>
                <td className="border p-3">{getValueOrZero(mark.appliedIn)}</td>
                <td className="border p-3">{getValueOrZero(mark.max_internal)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_internal)}</td>
                <td className="border p-3">{getValueOrZero(mark.internal)}</td>
                <td className="border p-3">{getValueOrZero(mark.max_theory)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_theory)}</td>
                <td className="border p-3">{getValueOrZero(mark.theory)}</td>
                <td className="border p-3">{getValueOrZero(mark.total)}</td>
                <td className="border p-3">{getValueOrZero(mark.grade)}</td>
                <td className="border p-3">{getValueOrZero(mark.gradePoints)}</td>
                <td className="border p-3">{getValueOrZero(mark.credit)}</td>
                <td className="border p-3">{getValueOrZero(mark.cg)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Back Button */}
      <div className="text-center mt-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="py-1 px-5 text-white bg-gray-600 rounded-md hover:bg-gray-700"
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
