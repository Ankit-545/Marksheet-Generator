import React from 'react';
import { FaUser, FaPlus, FaBook, FaClipboardList, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa'; // Font Awesome Icons
import { NavLink } from 'react-router-dom';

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
         
         
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg transform transition-all duration-300 hover:bg-green-800 hover:scale-105 shadow-lg hover:shadow-xl">
  <NavLink
    to="/Admin/UserAcess"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
    <span>View Data</span>
   
  </NavLink>
</button>
        </div>

        {/* Create User Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Create User</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new users to the system.</p>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/CreateUser"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            Create User
            </NavLink>
          </button>
        </div>

      

        {/* View Student Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaGraduationCap className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">View Student</h3>
          </div>
          <p className="mt-2 text-gray-700">View the details of students.</p>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/ShowStudentData"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            View Student
            </NavLink>
          </button>
        </div>

        {/* Add Student Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaPlus className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Add Student</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new students to the system.</p>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/StudentData"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            Add Student
            </NavLink>
          </button>
        </div>

        {/* Add Syllabus Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaBook className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Add Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-700">Add new syllabus content.</p><br></br>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/AddSyllabus"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            Add Syllabus
            </NavLink>
          </button>
        </div>

        {/* View Syllabus Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">View Syllabus</h3>
          </div>
          <p className="mt-2 text-gray-700">View existing syllabus content.</p>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/ShowSyllabusData"
    className="text-white hover:text-white font-semibold py-2 px-10 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            View Syllabus
            </NavLink>
          </button>
        </div>

        {/* Give Access to User Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaChalkboardTeacher className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Give Access to User</h3>
          </div>
          <p className="mt-2 text-gray-700">Grant access to users.</p><br></br>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/GiveAccess"
    className="text-white hover:text-white font-semibold py-2 px-12 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            Give Access
        </NavLink>
          </button>
        </div>

        {/* Generate Marksheet Card */}
        <div className="bg-gray-200 text-black rounded-lg shadow-xl p-6 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-gray-300">
          <div className="flex items-center space-x-4">
            <FaClipboardList className="text-3xl text-black" />
            <h3 className="text-xl font-semibold text-black">Generate Marksheet</h3>
          </div>
          <p className="mt-2 text-gray-700">Generate marksheets for students.</p>
          <button className="mt-4 w-full py-1 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
          <NavLink
    to="/Admin/ComputeMarks"
    className="text-white hover:text-white font-semibold py-2 px-4 border-2 border-transparent rounded-lg inline-flex items-center justify-center space-x-2 transform transition-all duration-300 hover:border-white"
  >
            Generate Marksheet
            </NavLink>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Homepage;
