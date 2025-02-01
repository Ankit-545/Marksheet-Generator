import React, { useState, useEffect } from 'react';
import { useFilterContext } from '../../../USER/component/FilterContext'; // Import useFilterContext hook
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook

function AddSyllabus() {
  const { selectedFilters } = useFilterContext(); // Access selected filters from the context
  const navigate = useNavigate(); // Initialize navigate function

  // Initial state is set based on the selected filters from the context
  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',  // Initialize with course from context
    academicYear: selectedFilters.year || '',  // Initialize with year from context
    semester: selectedFilters.semester || '',  // Initialize with semester from context
    file: null,
  });

  const [excelData, setExcelData] = useState(null); // Store parsed excel data

  // Whenever selectedFilters change, update the formData state accordingly
  useEffect(() => {
    setFormData({
      courseName: selectedFilters.course || '',
      academicYear: selectedFilters.year || '',
      semester: selectedFilters.semester || '',
      file: null, // Reset file when filters change
    });
  }, [selectedFilters]);

  // Handle file selection and parse the file to extract data
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prevState) => ({
      ...prevState,
      file: file,
    }));

    // Validate file type (only accept .xlsx files)
    if (file.type !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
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
        setExcelData(data); // Store parsed data
      } catch (error) {
        console.error("Error reading the Excel file:", error);
        alert("Error reading the file. Please try again.");
      }
    };

    reader.readAsBinaryString(file);
  };

  // Function to validate form fields and check the course, year, and semester
  const validateForm = () => {
    

    // Check if any of the required fields is empty or if file is missing
    const { courseName, academicYear, semester, file } = formData;
    if (courseName === 'Select Course' || academicYear === 'Select Year' || semester === 'Select Semester') {
      alert('Please select all fields before submitting.');
      console.log(courseName , academicYear , semester);
      return; // Prevent form submission
    }
    // Log the submitted filters
    const query = `Course: ${courseName}, Year: ${academicYear}, Semester: ${semester}`;
    console.log('Submitted Filters:', query);

    return true; // Allow form submission
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission

    // Check if any of the filters are still set to the default 'Select' option
    const { courseName, academicYear, semester, file } = formData;
    if (courseName === 'Select Course' || academicYear === 'Select Year' || semester === 'Select Semester') {
      alert('Please select all fields before submitting.');
      console.log(courseName , academicYear , semester);
      return; // Prevent form submission
    }
    // Log the submitted filters
    const query = `Course: ${courseName}, Year: ${academicYear}, Semester: ${semester}`;
    console.log('Submitted Filters:', query);
    

    // Proceed with form submission if validation passes
    if (validateForm()) {
      // If validation is successful, navigate to the syllabus details page
      navigate('/Admin/syllabus-details', {
        state: {
          formData, // Pass form data
          excelData, // Pass parsed excel data
        }
      });
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Add Syllabus</h2>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8 space-y-6">

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="courseName">Course Name</label>
          <input
            type="text"
            id="courseName"
            name="courseName"
            value={formData.courseName}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="academicYear">Academic Year</label>
          <input
            type="text"
            id="academicYear"
            name="academicYear"
            value={formData.academicYear}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="semester">Semester</label>
          <input
            type="text"
            id="semester"
            name="semester"
            value={formData.semester}
            readOnly
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="file">Upload Syllabus</label>
          <input
            type="file"
            id="file"
            accept=".xlsx"
            onChange={handleFileChange}
            required
            className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddSyllabus;
