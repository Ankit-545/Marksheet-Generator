import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaUser, FaRegEdit, FaSchool, FaUsers, FaSignOutAlt, FaUserPlus, FaBook, FaKey  , FaIdCardAlt } from 'react-icons/fa'; // Added FaKey for the Give Access icon

function AdminSidenav({ onSelect }) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = (page) => {
    onSelect(page);
  };

  const [showUsers, setShowUsers] = useState(false);

  const handleShowUsers = () => {
    setShowUsers(!showUsers);
  };

  return (
    <div className="flex">
      {/* Button to toggle the sidebar */}
      <button
        onClick={toggleSidebar}
        className="absolute top-4 left-4 bg-green-600 text-white p-2 rounded z-10 flex items-center justify-center"
      >
        {isOpen ? (
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        ) : (
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Sidebar */}
      {isOpen && (
        <aside className="flex flex-col w-72 h-screen bg-green-700 text-black shadow-lg transition-transform transform ease-in-out duration-300">
        
          <nav className="mt-4 flex-grow space-y-4">
            {/* ATKT Link with Icon */}
            {/* <NavLink
              to="/admin/ATKT"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('ATKT')}
            >
              <FaRegEdit className="mr-4 text-xl text-black" /> ATKT
            </NavLink> */}

            {/* Revaluation Link with Icon */}
            {/* <NavLink
              to="/Admin/Revaluation"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Revaluation')}
            >
              <FaRegEdit className="mr-4 text-xl text-black" /> Revaluation
            </NavLink> */}

            {/* Student Data Link with Icon */}
            <NavLink
              to="/Admin/"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Student Data')}
            >
              <FaSchool className="mr-4 text-xl text-black" /> Student Data
            </NavLink>

            {/* User Data Link with Icon */}
            <NavLink
              to="/Admin/UserAcess"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={handleShowUsers}
            >
              <FaUsers className="mr-4 text-xl text-black" /> User Data
            </NavLink>

            {/* Create User Link with Icon */}
            <NavLink
              to="/Admin/CreateUser"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Create User')}
            >
              <FaUser className="mr-4 text-xl text-black" /> Create User
            </NavLink>

            {/* Add Student Link with Icon */}
            <NavLink
              to="/Admin/StudentData"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Add Student')}
            >
              <FaUserPlus className="mr-4 text-xl text-black" /> Add Student
            </NavLink>

            <NavLink
              to="/Admin/ShowStudentData"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Add Student')}
            >
              <FaUserPlus className="mr-4 text-xl text-black" /> View Student
            </NavLink>

            {/* Add Syllabus Link with Icon */}
            <NavLink
              to="/Admin/AddSyllabus"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Add Syllabus')}
            >
              <FaBook className="mr-4 text-xl text-black" /> Add Syllabus
            </NavLink>

            {/* Add Syllabus Link with Icon */}
            <NavLink
              to="/Admin/ShowSyllabusData "
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('View Syllabus')}
            >
              <FaBook className="mr-4 text-xl text-black" /> View Syllabus
            </NavLink>

            {/* New Link: Give Access to User with Icon */}
            <NavLink
              to="/Admin/GiveAccess"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Give Access')}
            >
              <FaKey className="mr-4 text-xl text-black" /> Give Access to User
            </NavLink>
            <NavLink
              to="/Admin/ComputeMarks"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Give Access')}
            >
              <FaIdCardAlt className="mr-4 text-xl text-black" /> Generate Marksheet
            </NavLink>
          </nav>
        </aside>
      )}
    </div>
  );
}

export default AdminSidenav;
