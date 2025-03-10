import React from 'react';
import { FaUser, FaPlus, FaBook, FaClipboardList, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa'; // Font Awesome Icons

// Homepage Component
function Homepage() {
  return (
    <div className="container mx-auto py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Data Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaUser className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">User Data</h3>
          </div>
          <p className="mt-2 text-gray-700">View and manage user data.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            View Data
          </button>
        </div>

        {/* Create User Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Create User</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new users to the system.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Create User
          </button>
        </div>

        {/* Add User Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Add User</h3>
          </div>
          <p className="mt-2 text-gray-700">Add users to the platform.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Add User
          </button>
        </div>

        {/* View Student Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaGraduationCap className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">View Student</h3>
          </div>
          <p className="mt-2 text-gray-700">View the details of students.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            View Students
          </button>
        </div>

        {/* Add Student Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Add Student</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new students to the system.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Add Student
          </button>
        </div>

        {/* Add Syllabus Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaBook className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Add Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new syllabus content.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Add Syllabus
          </button>
        </div>

        {/* View Syllabus Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">View Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-700">View existing syllabus content.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            View Syllabus
          </button>
        </div>

        {/* Give Access to User Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaChalkboardTeacher className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Give Access to User</h3>
          </div>
          <p className="mt-2 text-gray-700">Grant access to users.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Give Access
          </button>
        </div>

        {/* Generate Marksheet Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Generate Marksheet</h3>
          </div>
          <p className="mt-2 text-gray-700">Generate marksheets for students.</p>
          <button className="mt-4 w-full py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
            Generate Marksheet
          </button>
        </div>
      </div>
    </div>
  );
}

export default Homepage;
