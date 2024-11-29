import React from 'react';
import { useLocation } from 'react-router-dom';

function StudentDetailsPage() {
  const location = useLocation();
  const { studentData } = location.state || {};

  return (
    <div className="container mx-auto p-8 max-w-6xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Details</h2>
      {studentData && studentData.length > 0 ? (
        <div
          className="overflow-auto"
          style={{ maxHeight: '75vh', border: '1px solid #ddd', borderRadius: '8px' }}
        >
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="sticky top-0 bg-gray-100">
              <tr>
                {Object.keys(studentData[0]).map((key) => (
                  <th key={key} className="border px-4 py-2 text-left">{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {studentData.map((student, index) => (
                <tr key={index} className="even:bg-gray-50">
                  {Object.values(student).map((value, idx) => (
                    <td key={idx} className="border px-4 py-2">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No student data available.</p>
      )}
    </div>
  );
}

export default StudentDetailsPage;
