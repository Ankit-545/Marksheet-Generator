import React, { useState, useEffect } from 'react';
import { useFilterContext } from '../../../USER/component/FilterContext'; 
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom'; 

function AddStudent() {
  const { selectedFilters } = useFilterContext(); 
  const navigate = useNavigate(); 

  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
    file: null,
  });

  const [imageData, setImageData] = useState([]); // State for storing image files
  const [excelData, setExcelData] = useState(null); 

  useEffect(() => {
    setFormData({
      courseName: selectedFilters.course || '',
      academicYear: selectedFilters.year || '',
      semester: selectedFilters.semester || '',
      file: null, 
    });
  }, [selectedFilters]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    // Ensure a file is selected
    if (!file) {
      alert("No file selected.");
      return;
    }
  
    // Check if the file has a valid MIME type and extension
    const fileType = file.type;
    const fileName = file.name;
    const validExtensions = ['.xlsx', '.xls'];  // Add .xls for older Excel files
  
    const fileExtension = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();
  
    if (!validExtensions.includes(fileExtension) || fileType !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
      alert("Please upload a valid Excel file (.xlsx).");
      return;
    }
  
    // Update state with the selected file
    setFormData((prevState) => ({
      ...prevState,
      file: file,
    }));
  
    // Use FileReader to read the file contents
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const arrayBuffer = e.target.result;
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });  // Use 'array' type for ArrayBuffer
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(worksheet);
        setExcelData(data);
        console.log("Excel Data:", data);  // Log the parsed data for verification
      } catch (error) {
        console.error("Error reading the Excel file:", error);
        alert("Error reading the file. Please try again.");
      }
    };
  
    reader.readAsArrayBuffer(file);  // Use readAsArrayBuffer instead of readAsBinaryString
  };
  

// this function is used to handle the image change

  const handleImageChange = (e) => {
    const files = e.target.files;
    if (files.length === 0) return;

    setImageData([...files]); 
  };

  const validateForm = (formType) => {
    const { courseName, academicYear, semester, file } = formData;
    if (formType === 'studentData') {
      if (courseName === 'Select Course' || academicYear === 'Select Year' || semester === 'Select Semester') {
        alert('Please select all fields before submitting.');
        return false; 
      }
      if (!file) {
        alert("Please upload a valid Excel file.");
        return false;
      }
    } else if (formType === 'imageUpload') {
      if (imageData.length === 0) {
        alert('Please upload at least one image.');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = (e, formType) => {
    e.preventDefault();

    if (validateForm(formType)) {
      if (formType === 'studentData') {
        navigate('/Admin/StudentDetail', {
          state: {
            formData,
            excelData,
          }
        });
      } else if (formType === 'imageUpload') {
        // Handle image data submission
        console.log("Images Submitted:", imageData);
        navigate('/Admin/DetailStudentImg', {
          state: {
            formData,
            imageData,
          }
        });
      }
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Add Student</h2>

      {/* Common Fields (Course Name, Year, Semester) */}
      <div className="mb-8">
       
        <div className="flex space-x-6">
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Course Name</label>
            <input
              type="text"
              value={formData.courseName}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Academic Year</label>
            <input
              type="text"
              value={formData.academicYear}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Semester</label>
            <input
              type="text"
              value={formData.semester}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>
        </div>
      </div>

      {/* Student Data Upload Card */}
      <div className="bg-white shadow-lg rounded-lg p-8 space-y-6 mb-8">
        <h3 className="text-2xl font-semibold text-green-600 mb-4">Upload Student Data</h3>
        <p className="text-sm text-gray-600 mb-4 text-red-600">
          * Please Select the Course Name , academicYear, Semester then upload the files*
        </p>
        <form onSubmit={(e) => handleSubmit(e, 'studentData')}>

          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="file">Upload Student Data</label>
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
              Submit Student Data
            </button>
          </div>
        </form>
      </div>

      {/* Image Upload Card */}
      <div className="bg-white shadow-lg rounded-lg p-8 space-y-6">
        <h3 className="text-2xl font-semibold text-green-600 mb-4">Upload Student Images</h3>
        <p className="text-sm text-gray-600 mb-4 text-red-600">
          * Please upload only existing student images. Ensure the file names are correct and the images match the student data.<br/>
          You can upload a single image, select multiple images, or upload an entire folder of images.*
        </p>
        <form onSubmit={(e) => handleSubmit(e, 'imageUpload')}>

  <div className="mb-6">
    <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="images">Upload Student Image(s)</label>
    <input
      type="file"
      id="images"
      accept="image/*"        // Accept only image files
      multiple                // Allow multiple images
      webkitdirectory         // Allow folder selection
      onChange={handleImageChange}
      required
      className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
    />
  </div>

  <div className="text-center">
    <button
      type="submit"
      className="py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700"
    >
      Submit Images
    </button>
  </div>
</form>

      </div>
      
    </div>
  );
}

export default AddStudent;
