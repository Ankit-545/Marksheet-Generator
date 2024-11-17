import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function SyllabusDetails() {
  const location = useLocation();
  const { formData, excelData } = location.state;
  const [payload, setPayload] = useState({});
  const [serverResponse, setServerResponse] = useState(null);
  const [error, setError] = useState(null);
  const api = process.env.REACT_APP_API;

  useEffect(() => {
    const createPayload = () => {
      const semesters = [
        {
          name: formData.semester,
          subjects: excelData.map((subject) => ({
            name: subject.name,
            subjectCode: subject.SubjectCode,
            subjectMarks: [
              {
                internal: subject.InternalMarks || '0',
                practical: subject.PracticalMarks || '0',
                theory: subject.TheoryMarks || '0',
                min_internal: subject.MinInternalMarks || '0',
                min_practical: subject.MinPracticalMarks || '0',
                min_theory: subject.MinTheoryMarks || '0',
              },
            ],
          })),
        },
      ];
      setPayload({ semesters });
    };
    createPayload();
  }, [formData, excelData]);

  const handleSubmit = async () => {
    try {
      console.log(payload);
      const response = await axios.post(`${api}/${formData.courseName}/${formData.academicYear}/syllabus`, payload);
      setServerResponse(response.data);
      alert("Data submitted successfully!");
    } catch (error) {
      setError(error);
      alert("Failed to submit data.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-center">Syllabus Details</h2>

      <div className="mb-4">
        <h3 className="text-lg font-semibold">Course Information:</h3>
        <ul>
          <li><strong>Course Name:</strong> {formData.courseName}</li>
          <li><strong>Academic Year:</strong> {formData.academicYear}</li>
          <li><strong>Semester:</strong> {formData.semester}</li>
        </ul>
      </div>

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

      <div className="mt-4">
        <button
          onClick={handleSubmit}
          disabled={serverResponse !== null}
          className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ${
            serverResponse !== null ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {serverResponse !== null ? "Submitted Successfully" : "Submit"}
        </button>
      </div>

      {error && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Error:</h3>
          <pre className="bg-red-100 p-4">{error.message}</pre>
        </div>
      )}
    </div>
  );
}

export default SyllabusDetails;
