import React from 'react';
import { NavLink } from 'react-router-dom'; // For routing

function HomeItem() {
  return (
    <div className="relative">
      {/* Full-screen message for non-desktop devices */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
        <div className="text-white text-3xl text-center p-6 bg-red-500 rounded-lg shadow-lg max-w-3xl">
          <p>This website is optimized for desktop devices. Please visit it on a larger screen.</p>
        </div>
      </div>

      {/* Main content for desktop users */}
      <div className="lg:block hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
          {/* Add Student Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">👨‍🎓</div>
            <h3 className="text-xl font-semibold mb-3">Add Student</h3>
            <NavLink
              to="/home/StudentData"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* See Student Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-3">See Student</h3>
            <NavLink
              to="/home/ShowStudentData"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* Add Syllabus Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">📖</div>
            <h3 className="text-xl font-semibold mb-3">Add Syllabus</h3>
            <NavLink
              to="/home/AddSyllabus"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* See Syllabus Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-3">See Syllabus</h3>
            <NavLink
              to="/home/ShowSyllabusData"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* Add Marks Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">💯</div>
            <h3 className="text-xl font-semibold mb-3">Add Marks</h3>
            <NavLink
              to="/home/SubjectMarksForm"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* Compute Marks Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-3">Compute Marks</h3>
            <NavLink
              to="/home/compute-marks"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* ATKT / Revaluation Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">⚖️</div>
            <h3 className="text-xl font-semibold mb-3">ATKT / Revaluation</h3>
            <NavLink
              to="/home/atkt-revaluation"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>

          {/* User Profile Card */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative z-10">
            <div className="text-4xl text-blue-500 mb-4">👤</div>
            <h3 className="text-xl font-semibold mb-3">User Profile</h3>
            <NavLink
              to="/home/user-profile"
              className="text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 border-2 border-blue-600 rounded-lg inline-block mt-3 transition-colors duration-300"
            >
              Go
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeItem;
