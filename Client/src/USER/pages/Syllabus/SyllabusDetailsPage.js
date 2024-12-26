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
    <div className="container mx-auto p-8 max-w-6xl">
      <h2 className="text-3xl font-semibold text-center text-blue-600 mb-8">Syllabus Details</h2>

      {/* Display Course, Year, and Semester */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <p className="text-lg font-medium">
          <strong>Course Name:</strong> {courseName}
        </p>
        <p className="text-lg font-medium">
          <strong>Academic Year:</strong> {academicYear}
        </p>
        <p className="text-lg font-medium">
          <strong>Semester:</strong> {semester}
        </p>
      </div>

      {/* Syllabus Table with Scroll */}
      <div className="overflow-auto" style={{ maxHeight: '300px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Name</th>
              <th className="border border-gray-300 px-4 py-2">Subject Code</th>
              <th className="border border-gray-300 px-4 py-2">Internal Marks</th>
              <th className="border border-gray-300 px-4 py-2">Theory Marks</th>
              <th className="border border-gray-300 px-4 py-2">Practical Marks</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Internal</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Theory</th>
              <th className="border border-gray-300 px-4 py-2">Minimum Practical</th>
            </tr>
          </thead>
          <tbody>
            {syllabusData.map((subject) => (
              <tr key={subject.id}>
                <td className="border border-gray-300 px-4 py-2">{subject.id}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.name}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectCode}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.internal || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.theory || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.practical || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_internal || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_theory || 'N/A'}</td>
                <td className="border border-gray-300 px-4 py-2">{subject.subjectMarks[0]?.min_practical || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-6">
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
