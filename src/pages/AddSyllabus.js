import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom';

function AddSyllabus({ selectedFilters }) {
  const [formData, setFormData] = useState({ file: null });
  const [excelData, setExcelData] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prevState) => ({
      ...prevState,
      file: file,
    }));

    if (file && file.type !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
      alert("Please upload a valid .xlsx file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const binaryStr = e.target.result;
        const workbook = XLSX.read(binaryStr, { type: 'binary' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(worksheet);
        setExcelData(data);
      } catch (error) {
        console.error("Error reading the Excel file:", error);
        alert("Error reading the file. Please try again.");
      }
    };

    reader.readAsBinaryString(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate if required fields are filled
    if (!selectedFilters.course) {
      alert("Please select a course name.");
      return;
    }
    if (!selectedFilters.year) {
      alert("Please select an academic year.");
      return;
    }
    if (!selectedFilters.semester) {
      alert("Please select a semester.");
      return;
    }
    if (!excelData || excelData.length === 0) {
      alert("Please upload a valid syllabus file.");
      return;
    }

    // Navigate to SyllabusDetails page with formData and excelData as state
    navigate("/SyllabusDetails", {
      state: {
        formData: {
          courseName: selectedFilters.course,
          academicYear: selectedFilters.year,
          semester: selectedFilters.semester,
        },
        excelData,
      },
    });
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Add Syllabus</h2>
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8 space-y-6">
        
        {/* Course Name */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="courseName">Course Name</label>
          <input
            type="text"
            id="courseName"
            name="courseName"
            value={selectedFilters.course}
            disabled
            className="block w-full p-3 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        {/* Academic Year */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="academicYear">Academic Year</label>
          <input
            type="text"
            id="academicYear"
            name="academicYear"
            value={selectedFilters.year}
            disabled
            className="block w-full p-3 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        {/* Semester */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="semester">Semester</label>
          <input
            type="text"
            id="semester"
            name="semester"
            value={selectedFilters.semester}
            disabled
            className="block w-full p-3 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        {/* File Input */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="file">Upload Syllabus File (.xlsx)</label>
          <input
            type="file"
            id="file"
            accept=".xlsx"
            onChange={handleFileChange}
            required
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="w-full py-3 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddSyllabus;
