import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function SyllabusDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Access data from location.state
  const syllabusData = location.state?.syllabusData;
  const courseName = location.state?.courseName || 'N/A';
  const academicYear = location.state?.academicYear || 'N/A';
  const semester = location.state?.semester || 'N/A';

  useEffect(() => {
    if (!syllabusData || syllabusData.length === 0) {
      alert('No syllabus data available.');
      navigate(-1);
    }
  }, [syllabusData, navigate]);

  if (!syllabusData || syllabusData.length === 0) {
    return <p className="text-center text-red-600">No syllabus data available.</p>;
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl space-y-6">
      <h2 className="text-3xl font-semibold text-center text-blue-600">Syllabus Details</h2>

      {/* Course Information as a Table with 2 Rows */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Course Information</h3>
        <table className="min-w-full table-auto border-collapse">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Course Name</td>
              <td className="border px-4 py-2">{courseName}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Academic Year</td>
              <td className="border px-4 py-2">{academicYear}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium text-gray-600">Semester</td>
              <td className="border px-4 py-2">{semester}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Syllabus Table */}
      <div className="overflow-auto mb-6">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Name</th>
              <th className="border border-gray-300 px-4 py-2">Subject Code</th>
              <th className="border border-gray-300 px-4 py-2">Internal Marks</th>
              <th className="border border-gray-300 px-4 py-2">Theory Marks</th>
              <th className="border border-gray-300 px-4 py-2">Practical Marks</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Internal</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Theory</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Practical</th>
              <th className="border border-gray-300 px-4 py-2">Credit</th>
            </tr>
          </thead>
          <tbody>
            {syllabusData.map((subject) => (
              <tr key={subject.id}>
                <td className="border border-gray-300 px-4 py-2">{subject.name}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.subjectCode}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.internal || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.theory || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.practical || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_internal || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_theory || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_practical || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.credit || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Go Back Button at the Bottom */}
      <div className="text-center">
        <button
          onClick={() => navigate(-1)}
          className="py-2 px-6 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}

export default SyllabusDetailsPage;
