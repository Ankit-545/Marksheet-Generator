import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function StudentDetail() {
  const location = useLocation();
  const { formData, excelData } = location.state || {};
  const [payload, setPayload] = useState({});
  const [serverResponse, setServerResponse] = useState(null);
  const [error, setError] = useState(null);
  const api = process.env.REACT_APP_API;

  useEffect(() => {
    const createPayload = () => {
      if (!formData || !excelData) return;

      console.log('Form Data:', formData); // Log formData
      console.log('Excel Data:', excelData); // Log excelData


      const newPayload = 
        excelData.map((student) => ({ 
            pnr : student.PNR,
            seatNo : student.SeatNo,
            name : student.Name,
            academicYear : formData.academicYear,
            sem : formData.semester,
          }));

    

    //   console.log('Generated Payload:', newPayload); // Log generated payload

      setPayload(newPayload);
    };

    createPayload();
  }, [formData, excelData]);

  const handleSubmit = async () => {
    try {
     console.log('Submitting Payload:', payload); // Log payload before submission

      const response = await axios.post(
        `${api}/api/student/save/${formData.courseName}/${formData.academicYear}`,
        payload
      );
      setServerResponse(response.data);

      console.log('Server Response:', response.data); // Log server response
      alert('Data submitted successfully!');
    } catch (error) {
      console.error('Error submitting data:', error); // Log error details
      setError(error);
      alert('Failed to submit data.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-center">Student Details</h2>

      <div className="mb-4">
        <h3 className="text-lg font-semibold">Course Information:</h3>
        <ul>
          <li><strong>Course Name:</strong> {formData?.courseName || 'Not Available'}</li>
          <li><strong>Academic Year:</strong> {formData?.academicYear || 'Not Available'}</li>
          <li><strong>Semester:</strong> {formData?.semester || 'Not Available'}</li>
        </ul>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold">Excel Data:</h3>
        {excelData ? (
          <div className="overflow-x-auto overflow-y-auto h-[400px] border rounded-lg">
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
          </div>
        ) : (
          <p>No data to display.</p>
        )}
      </div>

      <div className="mt-4">
        <button
          onClick={handleSubmit}
          disabled={serverResponse !== null}
          className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ${
            serverResponse !== null ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {serverResponse !== null ? 'Submitted Successfully' : 'Submit'}
        </button>
      </div>

      {error && (
        <div className="mt-4">
          <h3 className="text-red-600">Error: {error.message}</h3>
        </div>
      )}
    </div>
  );
}

export default StudentDetail;
