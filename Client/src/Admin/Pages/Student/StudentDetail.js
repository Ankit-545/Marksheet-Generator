import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function StudentDetail() {
  const location = useLocation();
  const { formData, excelData } = location.state || {};
  const [payload, setPayload] = useState([]);
  const [serverResponse, setServerResponse] = useState(null);
  const [error, setError] = useState(null);
  const api = process.env.REACT_APP_API;

  useEffect(() => {
    const createPayload = () => {
      if (!formData || !excelData) return;

      console.log('Form Data:', formData); // Log formData
      console.log('Excel Data:', excelData); // Log excelData

      const newPayload = excelData.map((student) => ({
        pnr: student.PNR,
        seatNo: student.seatNo,
        name: student.Name,
        academicYear: formData.academicYear,
        abc : student.ABCNumber
        //sem: formData.semester,
      }));

      setPayload(newPayload);
    };

    createPayload();
  }, [formData, excelData]);

  const handleSubmit = async () => {
    try {
      console.log('Submitting Payload:', payload); // Log payload before submission
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `${api}/api/student/save/${formData.courseName}/${formData.academicYear}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      setServerResponse(response.data); // Set server response in state
      alert(`Server Response: ${JSON.stringify(response.data)}`); // Show response data in alert
  
      alert('Data submitted successfully!');
    } catch (error) {
      console.error('Error submitting data:', error); // Log error details
      
      // Show error response if it exists, otherwise just the error message
      const errorMessage = error.response ? error.response.data : error.message;
      alert(`${JSON.stringify(errorMessage)}`);
      
      setError(error);
    }
  };
  

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-center">Student Details</h2>

      {/* Course Information Display in Table Format */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Course Information</h3>
        <table className="min-w-full table-auto border-collapse">
          {/* <thead>
            <tr>
              <th className="border px-4 py-2 text-left">Field</th>
              <th className="border px-4 py-2 text-left">Value</th>
            </tr>
          </thead> */}
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-semibold">Course Name:</td>
              <td className="border px-4 py-2">{formData?.courseName || 'Not Available'}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">Academic Year:</td>
              <td className="border px-4 py-2">{formData?.academicYear || 'Not Available'}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">Semester:</td>
              <td className="border px-4 py-2">{formData?.semester || 'Not Available'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Number of Students Section */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">
          Number of Students: {excelData?.length || 0}
        </h3>
      </div>

      {/* Excel Data Display in Table Format */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Excel Data</h3>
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

      {/* Submit Button */}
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

      {/* Error Display */}
      {error && (
        <div className="mt-4">
          <h3 className="text-red-600">Error: {error.message}</h3>
        </div>
      )}
    </div>
  );
}

export default StudentDetail;
