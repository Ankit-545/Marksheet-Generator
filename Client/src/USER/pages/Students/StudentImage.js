import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios

function StudentImage() {
  // State to manage form inputs
  const [formData, setFormData] = useState({
    courseName: '',
    academicYear: '',
    semester: '',
    images: [], // State to hold selected image files
  });

  const [submitted, setSubmitted] = useState(false); // Flag to indicate form submission
  const navigate = useNavigate(); // Hook for navigation

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle image input change (multiple image files)
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prevState) => ({
      ...prevState,
      images: files, // Store selected image files
    }));
  };

  // Handle form submission with Axios
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Form Data:', formData);

    // Create a FormData object to send data and files to the server
    const formDataToSend = new FormData();
    formDataToSend.append('courseName', formData.courseName);
    formDataToSend.append('academicYear', formData.academicYear);
    formDataToSend.append('semester', formData.semester);

    // Append the selected images to FormData
    formData.images.forEach((image, index) => {
      formDataToSend.append(`images[${index}]`, image); // Add images with index for differentiation
    });

    // Get the Authorization token (e.g., from localStorage or state)
    const token = localStorage.getItem("jwtToken");


    // Send the FormData to the backend using Axios
    axios
      .post(`${process.env.REACT_APP_API}/api/student/upload/${formData.courseName}/${formData.academicYear}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data', // Ensure the correct content type is set
          'Authorization': `Bearer ${token}`, // Include the token in the Authorization header
        },
      })
      .then((response) => {
        console.log('Success:', response.data);
        alert('Upload successful!'); // Alert on success
        // Navigate after successful upload
        navigate('/home');
      })
      .catch((error) => {
        console.error('Error:', error);
        alert('Error uploading images!'); // Alert on failure
      });
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Upload Student Syllabus Data</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Course Name */}
        <div>
          <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">
            Course Name
          </label>
          <input
            type="text"
            id="courseName"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>

        {/* Academic Year */}
        <div>
          <label htmlFor="academicYear" className="block text-sm font-medium text-gray-700">
            Academic Year
          </label>
          <input
            type="text"
            id="academicYear"
            name="academicYear"
            value={formData.academicYear}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>

    

        {/* File Input for Image Upload */}
        <div>
          <label htmlFor="images" className="block text-sm font-medium text-gray-700">
            Upload Student Images (PNR-Based)
          </label>
          <input
            type="file"
            id="images"
            name="images"
            accept="image/*"
            multiple // Allow multiple images
            webkitdirectory // Allow folder selection
            onChange={handleImageChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Submit Syllabus and Images
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentImage;
