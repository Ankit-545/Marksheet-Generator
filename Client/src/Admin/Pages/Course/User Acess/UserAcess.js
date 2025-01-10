import React, { useState } from 'react';

function UserAccess() {
  // States to control visibility of each section
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddMarks, setShowAddMarks] = useState(false);
  const [showAddSyllabus, setShowAddSyllabus] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">User Access</h1>

        {/* Toggle Buttons */}
        <div className="flex justify-center space-x-6 mb-6">
          {/* Button to Toggle Add Student Section */}
          <button
            onClick={() => setShowAddStudent(!showAddStudent)}
            className={`px-6 py-3 text-lg font-medium rounded-md ${showAddStudent ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-800'} hover:bg-green-500 transition duration-300`}
          >
            {showAddStudent ? 'Hide Add Student' : 'Show Add Student'}
          </button>

          {/* Button to Toggle Add Marks Section */}
          <button
            onClick={() => setShowAddMarks(!showAddMarks)}
            className={`px-6 py-3 text-lg font-medium rounded-md ${showAddMarks ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-800'} hover:bg-green-500 transition duration-300`}
          >
            {showAddMarks ? 'Hide Add Marks' : 'Show Add Marks'}
          </button>

          {/* Button to Toggle Add Syllabus Section */}
          <button
            onClick={() => setShowAddSyllabus(!showAddSyllabus)}
            className={`px-6 py-3 text-lg font-medium rounded-md ${showAddSyllabus ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-800'} hover:bg-green-500 transition duration-300`}
          >
            {showAddSyllabus ? 'Hide Add Syllabus' : 'Show Add Syllabus'}
          </button>
        </div>

        {/* Content Sections */}
        <div className="mt-6">
          {showAddStudent && (
            <div className="text-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-700">Add New Student</h2>
              <p className="mt-4 text-gray-600">Here you can add student information.</p>
              {/* Add your Add Student form or content here */}
            </div>
          )}

          {showAddMarks && (
            <div className="text-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-700">Add Marks</h2>
              <p className="mt-4 text-gray-600">Here you can add marks for students.</p>
              {/* Add your Add Marks form or content here */}
            </div>
          )}

          {showAddSyllabus && (
            <div className="text-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-700">Add Syllabus</h2>
              <p className="mt-4 text-gray-600">Here you can add syllabus details.</p>
              {/* Add your Add Syllabus form or content here */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserAccess;
