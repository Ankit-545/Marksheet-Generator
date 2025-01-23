import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaUser, FaRegEdit, FaSchool, FaUsers, FaSignOutAlt } from 'react-icons/fa'; // Import icons from react-icons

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
            <NavLink
              to="/admin/ATKT"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('ATKT')}
            >
              <FaRegEdit className="mr-4 text-xl text-black" /> ATKT
            </NavLink>

            {/* Revaluation Link with Icon */}
            <NavLink
              to="/admin/Revaluation"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Revaluation')}
            >
              <FaRegEdit className="mr-4 text-xl text-black" /> Revaluation
            </NavLink>

            {/* Student Data Link with Icon */}
            <NavLink
              to="/admin/StudentData"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Student Data')}
            >
              <FaSchool className="mr-4 text-xl text-black" /> Student Data
            </NavLink>

            {/* User Data Link with Icon */}
            <NavLink
              to="/admin/UserAcess"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={handleShowUsers}
            >
              <FaUsers className="mr-4 text-xl text-black" /> User Data
            </NavLink>

            {/* Create User Link with Icon */}
            <NavLink
              to="/admin/CreateUser"
              className="flex items-center px-5 py-3 rounded-lg text-black hover:bg-green-600 transition-all ease-in-out"
              onClick={() => handleLinkClick('Create User')}
            >
              <FaUser className="mr-4 text-xl text-black" /> Create User
            </NavLink>
          </nav>

          {/* Logout Button with red background */}
          <div className="p-4 mt-4">
            <NavLink
              to="/Start"
              className="flex items-center px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-all ease-in-out"
            >
              <FaSignOutAlt className="mr-4 text-xl text-white" /> Logout
            </NavLink>
          </div>
        </aside>
      )}
    </div>
  );
}

export default AdminSidenav;
