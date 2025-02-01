import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function SyllabusDetails() {
  const location = useLocation();
  const { formData, excelData } = location.state || {}; // Access passed state
  const [payload, setPayload] = useState({});
  const [serverResponse, setServerResponse] = useState(null);
  const [error, setError] = useState(null);
  const api = process.env.REACT_APP_API;

  useEffect(() => {
    const createPayload = () => {
      if (!formData || !excelData) return;

      // Log excelData when it changes
      console.log('Excel Data:', excelData);

      // Create the payload that includes the course information and Excel data
      const semesters = [
        {
          name: formData.semester,
          subjects: excelData.map((subject) => ({
            name: subject.name,
            subjectCode: subject.SubjectCode,
            credit: subject.credit,
            subjectMarks: [
              {
                subjectCode: subject.SubjectCode,
                internal: subject.InternalMarks || '0',
                practical: subject.PracticalMarks || '0',
                theory: subject.TheoryMarks || '0',
                min_internal: subject.MinInternalMarks || '0',
                min_practical: subject.MinPracticalMarks || '0',
                min_theory: subject.MinTheoryMarks || '0',
                credit: subject.credit,
              },
            ],
          })),
        },
      ];

      // Set the payload to include course details and the semester data
      setPayload({
        courseName: formData.courseName,
        academicYear: formData.academicYear,
        semester: formData.semester,
        semesters: semesters,
      });
    };

    createPayload(); // Generate payload when formData or excelData changes
  }, [formData, excelData]);

  const handleSubmit = async () => {
    try {
      console.log('Payload:', payload); // Log the payload with course info and Excel data
      const token = localStorage.getItem('jwtToken');
      // Uncomment below to actually submit the data to your backend API
      const response = await axios.post(`${api}/${formData.courseName}/${formData.academicYear}/syllabus`, payload , {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    
      setServerResponse(response.data);
      alert("Data submitted successfully!");
    } catch (error) {
      console.error('Error submitting data:', error);
      setError(error);
      alert("Failed to save Syllabus");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">Syllabus Details</h2>

      {/* Course Information Display in Table Format */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Course Information</h3>
        <table className="min-w-full table-auto border-collapse">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-semibold">Course Name:</td>
              <td className="border px-4 py-2">{formData?.courseName || "Not Available"}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">Academic Year:</td>
              <td className="border px-4 py-2">{formData?.academicYear || "Not Available"}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">Semester:</td>
              <td className="border px-4 py-2">{formData?.semester || "Not Available"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Excel Data Display in Table Format */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Excel Data</h3>
        {excelData ? (
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2 text-left">Subject Code</th>
                <th className="border px-4 py-2 text-left">Name</th>
                <th className="border px-4 py-2 text-left">Internal Marks</th>
                <th className="border px-4 py-2 text-left">Min Internal</th>
                <th className="border px-4 py-2 text-left">Max Internal</th>
                <th className="border px-4 py-2 text-left">Practical Marks</th>
                <th className="border px-4 py-2 text-left">Min Practical</th>
                <th className="border px-4 py-2 text-left">Max Practical</th>
                <th className="border px-4 py-2 text-left">Theory Marks</th>
                <th className="border px-4 py-2 text-left">Min Theory</th>
                <th className="border px-4 py-2 text-left">Max Theory</th>
                <th className="border px-4 py-2 text-left">Credit</th>
              </tr>
            </thead>
            <tbody>
              {excelData.map((subject, index) => (
                <tr key={index} className="even:bg-gray-50">
                  <td className="border px-4 py-2">{subject.SubjectCode || 'N/A'}</td>
                  <td className="border px-4 py-2">{subject.name || 'N/A'}</td>
                  <td className="border px-4 py-2">{subject.InternalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MinInternalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MaxInternalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.PracticalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MinPracticalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MaxPracticalMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.TheoryMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MinTheoryMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.MaxTheoryMarks || '0'}</td>
                  <td className="border px-4 py-2">{subject.credit || '0'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No data to display.</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="mt-4">
        <button
          onClick={handleSubmit}
          disabled={serverResponse !== null}
          className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ${serverResponse !== null ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {serverResponse !== null ? "Submitted Successfully" : "Submit"}
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mt-4">
          <h3 className="text-red-600">Error: {error.message}</h3>
        </div>
      )}
    </div>
  );
}

export default SyllabusDetails;
