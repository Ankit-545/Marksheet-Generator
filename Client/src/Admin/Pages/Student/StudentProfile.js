import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import axios from 'axios';
import { FaTrashAlt } from 'react-icons/fa';  // Import the delete icon

function StudentProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { student, formData } = location.state || {}; // Get student and formData from state
  const [marks, setMarks] = useState(student?.marks || []); // Set initial marks state

  if (!student) {
    return <p>No student data provided.</p>;
  }

  // Function to handle empty or undefined values and show '0'
  const getValueOrZero = (value) => {
    return value != null ? value : '0'; // Return the value if it's not null/undefined, else return '0'
  };

  // Function to download the student profile as a PDF
  const downloadProfilePDF = () => {
    const doc = new jsPDF();

    // Title of the PDF
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('Student Profile', 14, 20);

    // Course Information
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Programme: ${getValueOrZero(formData?.courseName)}`, 14, 30);
    doc.text(`Semester: ${getValueOrZero(formData?.semester)}`, 14, 40); // Safeguard here
    doc.text(`Academic Year: ${getValueOrZero(formData?.academicYear)}`, 14, 50);
    doc.text(`PRN: ${getValueOrZero(student.pnr)}`, 14, 60);
    doc.text(`Examination Seat No: ${getValueOrZero(student.seatNo)}`, 14, 70);
    doc.text(`Name: ${getValueOrZero(student.name)}`, 14, 80);

    const profile = async (student) => {
      try {
        // Get the JWT token from local storage
        const token = localStorage.getItem('jwtToken');
        if (!token) {
          alert('User is not authenticated. Please log in again.');
          return;
        }
    
        // Call the API to fetch the student's image
        const response = await axios.get(
          `${process.env.REACT_APP_API}/api/student/${student.pnr}/image`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            responseType: 'blob', // Important to fetch the image as a blob
          }
        );
    
        // Create an object URL for the image blob
        const imageUrl = URL.createObjectURL(response.data);
    
        // You can now use `imageUrl` to display the image in the UI
        console.log('Image URL:', imageUrl);
    
        // Example: Update the UI with the image
        // document.getElementById('studentImage').src = imageUrl; // Assuming there's an <img id="studentImage">
      } catch (error) {
        console.error('Error fetching image:', error);
        alert('Failed to load image. Please try again later.');
      }
    };
    


    // Marks Table
    doc.autoTable({
      head: [
        ['Subject Code', 'Subject Name', 'Applied in MM/YY', 'Max Internal', 'Min Internal', 'Internal', 
        'Max Theory', 'Min Theory', 'Theory', 'Total Marks', 'Grade', 'Grade Points', 'Credits', 'CG', 'Sgpi']
      ],
      body: marks.map(mark => [
        getValueOrZero(mark.subjectCode),
        getValueOrZero(mark.subject),
        getValueOrZero(mark.appliedIn),
        getValueOrZero(mark.max_internal),
        getValueOrZero(mark.min_internal),
        getValueOrZero(mark.internal),
        getValueOrZero(mark.max_theory),
        getValueOrZero(mark.min_theory),
        getValueOrZero(mark.theory),
        getValueOrZero(mark.total),
        getValueOrZero(mark.grade),
        getValueOrZero(mark.gradePoints),
        getValueOrZero(mark.credit),
        getValueOrZero(mark.cg),
        getValueOrZero(mark.practical),
        getValueOrZero(mark.min_practical),
        getValueOrZero(mark.max_practical)
      ]),

      startY: 90, // Start the table a little lower to make space for the title
      margin: { top: 20 },
      theme: 'grid',
      styles: { fontSize: 10 },
    });

    // Download the PDF
    doc.save(`${student.name}_Profile.pdf`);
  };

  // Delete Subject Handler
  const deleteSubject = async (courseName, academicYear, semester, subjectCode) => {
    try {
      const token = localStorage.getItem('jwtToken');
      if (!token) {
        alert('User is not authenticated. Please log in again.');
        return;
      }

      // Call the delete API
      const response = await axios.delete(
        `${process.env.REACT_APP_API}/api/student/delete/marks/${courseName}/${academicYear}/${semester}/${subjectCode}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("response : ", response);
      if (response.status === 200) {
        // Update the state by filtering out the deleted subject
        const updatedMarks = marks.filter((mark) => mark.subjectCode !== subjectCode);
        setMarks(updatedMarks);
        alert('Subject deleted successfully!');
      } else {
        alert('Failed to delete the subject');
      }
    } catch (err) {
      console.error('Error during deletion:', err);
      alert('Error while deleting the subject');
    }
  };

  return (
    <div className="container mx-auto p-5 max-w-max">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Profile</h2>

      {/* Student Info Section in Table Format */}
      <div className="bg-white p-2 shadow rounded mb-8">
        <h3 className="text-xl font-semibold mb-4">Student Info</h3>
        <table className="min-w-full border-collapse border border-gray-300">
          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Programme</td>
              <td className="border p-2">{getValueOrZero(formData?.courseName)}</td>
              <td className="border p-2 font-semibold">Semester</td>
              <td className="border p-2">{getValueOrZero(formData?.semester)}</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">PRN</td>
              <td className="border p-2">{getValueOrZero(student.pnr)}</td>
              <td className="border p-2 font-semibold">Academic Year</td>
              <td className="border p-2">{getValueOrZero(formData?.academicYear)}</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Examination Seat No.</td>
              <td className="border p-2">{getValueOrZero(student.seatNo)}</td>
              <td className="border p-2 font-semibold">Name of the Student</td>
              <td className="border p-2">{getValueOrZero(student.name)}</td>
              <td className="py-2 px-4 border-b">
              
              </td>

            </tr>

          </tbody>
        </table>
      </div>

     {/* Marks Table */}
<div className="overflow-auto text-xs" style={{ border: '1px solid #ddd', borderRadius: '8px' }}>
  <table className="min-w-full border-collapse border border-gray-300">
    {/* Table Header */}
    <thead className="sticky top-0 bg-gray-100">
      <tr>
        <th className="border p-3" rowSpan="2">Subject Code</th>
        <th className="border p-3" rowSpan="2">Subject Name</th>
        <th className="border p-3" rowSpan="2">Applied in MM/YY</th>
        <th className="border p-3" colSpan="3">Internal Examination</th>
        <th className="border p-3" colSpan="3">Semester End Examination</th>
        <th className="border p-3" colSpan="3">Total Marks</th>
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
        <th className="border p-3">Max</th>
        <th className="border p-3">Min</th>
        <th className="border p-3">Obtained</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody>
      {marks.map((mark, index) => {
        const hasPractical = mark.max_practical > 0; 
        const hasTheory = mark.max_theory > 0; 
       // @GetMapping("/get/{courseName}/{academicYear}/{sem}/{pnr}")
        return (
          <>
            {/* First Row: Display Internal Marks and Theory Marks */}
            {hasTheory && (
              <tr key={`${index}-1`}>
                <td className="border p-3">{getValueOrZero(mark.subjectCode)}</td>
                <td className="border p-3 break-words max-w-xs">
  {getValueOrZero(mark.subject)}
</td>
                <td className="border p-3">{getValueOrZero(mark.appliedIn)}</td>

                {/* Internal marks */}
                <td className="border p-3">{getValueOrZero(mark.max_internal)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_internal)}</td>
                <td className="border p-3">{getValueOrZero(mark.internal)}</td>

                {/* Theory Marks */}
                <td className="border p-3">{getValueOrZero(mark.max_theory)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_theory)}</td>
                <td className="border p-3">{getValueOrZero(mark.theory)}</td>

                {/* Total Marks, Grade, Grade Points, Credit, CG */}
                <td className="border p-3">{getValueOrZero(mark.max_total)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_total)}</td>
                <td className="border p-3">{getValueOrZero(mark.total)}</td>

                <td className="border p-3">{getValueOrZero(mark.grade)}</td>
                <td className="border p-3">{getValueOrZero(mark.gradePoints)}</td>
                <td className="border p-3">{getValueOrZero(mark.credit)}</td>
                <td className="border p-3">{getValueOrZero(mark.cg)}</td>

              
              </tr>
            )}
            
            {/* Second Row for Practical Marks if available */}
            {hasPractical && (
              <tr key={`${index}-2`}>
                <td className="border p-3">{getValueOrZero(mark.subjectCode)}</td>
                <td className="border p-3 break-words">{getValueOrZero(mark.subject)}</td> {/* Subject name wraps */}
                <td className="border p-3">{getValueOrZero(mark.appliedIn)}</td>

                {/* Replace Internal Marks with Practical Marks */}
                <td className="border p-3">{getValueOrZero(mark.max_practical)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_practical)}</td>
                <td className="border p-3">{getValueOrZero(mark.practical)}</td>

                {/* Leave Theory marks as '-' or empty if practical exists */}
                <td className="border p-3">-</td>
                <td className="border p-3">-</td>
                <td className="border p-3">-</td>

                {/* Total Marks, Grade, Grade Points, Credit, CG */}
                <td className="border p-3">{getValueOrZero(mark.max_total)}</td>
                <td className="border p-3">{getValueOrZero(mark.min_total)}</td>
                <td className="border p-3">{getValueOrZero(mark.total)}</td>

                <td className="border p-3">{getValueOrZero(mark.grade)}</td>
                <td className="border p-3">{getValueOrZero(mark.gradePoints)}</td>
                <td className="border p-3">{getValueOrZero(mark.credit)}</td>
                <td className="border p-3">{getValueOrZero(mark.cg)}</td>

                
              </tr>
            )}
          </>
        );
      })}

      {/* Last Row for SGPI */}
      <tr>
  <td colSpan="2" className="border p-3 text-right font-semibold">
    <div className="flex flex-col items-center">
      <div className="font-semibold">Credit Points : 
      {getValueOrZero(student.creditPoints[formData?.semester])}</div>
    </div>
  </td>

  {/* Result */}
  <td colSpan="2" className="border p-3 text-right font-semibold">
    <div className="flex flex-col items-center">
      <div className="font-semibold">Result:   {getValueOrZero(student.result[formData?.semester])}</div>
    </div>
  </td>

  {/* CG */}
  <td  colSpan="2" className="border p-3">
    <div className="flex flex-col items-center">
      <div className="font-semibold">CG : {getValueOrZero(student.cg[formData?.semester])}</div>
    </div>
  </td>

  {/* SGPI */}
  <td   colSpan="2" className="border p-3">
    <div className="flex flex-col items-center">
      <div className="font-semibold">SGPI : {getValueOrZero(student.sgpi[formData?.semester])}</div>
    </div>
  </td>
</tr>

    </tbody>
  </table>
</div>


      {/* Back and Download Buttons */}
      <div className="text-center mt-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="py-1 px-5 text-white bg-gray-600 rounded-md hover:bg-gray-700"
        >
          Back
        </button>

        <button
          type="button"
          onClick={downloadProfilePDF}
          className="py-1 px-5 text-white bg-blue-600 rounded-md hover:bg-blue-700 ml-4"
        >
          Download Profile
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
