import React from 'react';
import { FaUser, FaPlus, FaBook, FaClipboardList, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa'; // Font Awesome Icons

// Homepage Component
function Homepage() {
  return (
    <div className="container mx-auto py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Data Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaUser className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">User Data</h3>
          </div>
          <p className="mt-2 text-gray-300">View and manage user data.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            View Data
          </button>
        </div>

        {/* Create User Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Create User</h3>
          </div>
          <p className="mt-2 text-gray-300">Add new users to the system.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Create User
          </button>
        </div>

        {/* Add User Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Add User</h3>
          </div>
          <p className="mt-2 text-gray-300">Add users to the platform.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Add User
          </button>
        </div>

        {/* View Student Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaGraduationCap className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">View Student</h3>
          </div>
          <p className="mt-2 text-gray-300">View the details of students.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            View Students
          </button>
        </div>

        {/* Add Student Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Add Student</h3>
          </div>
          <p className="mt-2 text-gray-300">Add new students to the system.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Add Student
          </button>
        </div>

        {/* Add Syllabus Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaBook className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Add Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-300">Add new syllabus content.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Add Syllabus
          </button>
        </div>

        {/* View Syllabus Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">View Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-300">View existing syllabus content.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            View Syllabus
          </button>
        </div>

        {/* Give Access to User Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaChalkboardTeacher className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Give Access to User</h3>
          </div>
          <p className="mt-2 text-gray-300">Grant access to users.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Give Access
          </button>
        </div>

        {/* Generate Marksheet Card */}
        <div className="bg-black text-white rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-green-700">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-green-500" />
            <h3 className="text-xl font-semibold text-white">Generate Marksheet</h3>
          </div>
          <p className="mt-2 text-gray-300">Generate marksheets for students.</p>
          <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Generate Marksheet
          </button>
        </div>
      </div>
    </div>
  );
}

export default Homepage;
