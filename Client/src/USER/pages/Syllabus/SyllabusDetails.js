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
    

      // Uncomment below to actually submit the data to your backend API
      const response = await axios.post(`${api}/${formData.courseName}/${formData.academicYear}/syllabus`, payload);
      setServerResponse(response.data);
      alert("Data submitted successfully!");
    } catch (error) {
      console.error('Error submitting data:', error);
      setError(error);
      alert("Failed to submit data.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-center">Syllabus Details</h2>

      {/* Course Information Display */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Course Information:</h3>
        <ul>
          <li><strong>Course Name:</strong> {formData?.courseName || "Not Available"}</li>
          <li><strong>Academic Year:</strong> {formData?.academicYear || "Not Available"}</li>
          <li><strong>Semester:</strong> {formData?.semester || "Not Available"}</li>
        </ul>
      </div>

      {/* Excel Data Display */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Excel Data:</h3>
        {excelData ? (
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr>
                {Object.keys(excelData[0]).map((key) => (
                  <th key={key} className="border px-4 py-2 text-left">{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {excelData.map((row, index) => (
                <tr key={index}>
                  {Object.values(row).map((value, idx) => (
                    <td key={idx} className="border px-4 py-2">{value}</td>
                  ))}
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
