import React from 'react';
import { useLocation } from 'react-router-dom';

function DetailStudentImg() {
  const { state } = useLocation();
  const { formData, imageData } = state;  // Extract form data and image data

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
    </div>
  );
}

export default DetailStudentImg;
