import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function DetailStudentImg() {
  const { state } = useLocation();
  const { formData, imageData } = state || {};  // Handle missing state gracefully

  const [isSubmitting, setIsSubmitting] = useState(false);
  const api = process.env.REACT_APP_API;

  // Function to handle the form submission
  const handleSubmit = async () => {
    if (!imageData || imageData.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    setIsSubmitting(true);

    // Form data to be sent to the backend
    const formDataToSend = new FormData();

     // Append the selected images to FormData
    //  formData.images.forEach((image, index) => {
    //   formDataToSend.append(`images[${index}]`, image); // Add images with index for differentiation
    // });

    // Append image files
    imageData.forEach((image, index) => {
      formDataToSend.append(`images[${index}]`, image);
    });

    try {
      // Getting the token from localStorage
      const token = localStorage.getItem('jwtToken');
      if (!token) {
        alert("You are not authenticated.");
        setIsSubmitting(false);
        return;
      }

      // Sending the request using axios
      const response = await axios.post(
        `${api}/api/student/upload/${formData.courseName}/${formData.academicYear}`,
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        alert('Images uploaded successfully!');
      } else {
        alert('Failed to upload images.');
      }
    } catch (error) {
      console.error("Error uploading images:", error);

      // Handle error based on status code or type
      if (error.response && error.response.data) {
        alert(`Error: ${error.response.data.message || 'An error occurred.'}`);
      } else {
        alert('An error occurred while uploading images.');
      }
    }

    setIsSubmitting(false);
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Student Details</h2>

      {/* Display Course Name, Year, Semester */}
      <div className="mb-8">
        <div className="flex space-x-6">
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Course Name</label>
            <p className="block w-full p-3 border border-gray-300 rounded-md bg-gray-200">{formData.courseName}</p>
          </div>
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Academic Year</label>
            <p className="block w-full p-3 border border-gray-300 rounded-md bg-gray-200">{formData.academicYear}</p>
          </div>
          <div className="flex-1">
            <label className="block text-lg font-medium text-gray-700 mb-2">Semester</label>
            <p className="block w-full p-3 border border-gray-300 rounded-md bg-gray-200">{formData.semester}</p>
          </div>
        </div>
      </div>

      {/* Display Images */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-green-600 mb-4">Uploaded Student Images</h3>
        <div className="flex flex-wrap space-x-4">
          {imageData && imageData.length > 0 ? (
            imageData.map((image, index) => (
              <div key={index} className="mb-4">
                <img
                  src={URL.createObjectURL(image)}  // Create a temporary URL for the image
                  alt={`student-image-${index}`}
                  className="w-32 h-32 object-cover rounded-md"
                />
                <p className="text-center mt-2">{image.name}</p>
              </div>
            ))
          ) : (
            <p>No images uploaded.</p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`px-6 py-3 mt-4 text-white bg-green-600 rounded-md hover:bg-green-700 transition ${
            isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Uploading...' : 'Submit'}
        </button>
      </div>
    </div>
  );
}

export default DetailStudentImg;
