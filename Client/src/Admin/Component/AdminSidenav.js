import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function AdminSidenav({ onSelect }) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = (page) => {
    onSelect(page);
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
        <aside className="flex flex-col w-64 h-[92vh] bg-green-600 text-base text-black shadow-lg transition-transform transform">
          <nav className="mt-4 flex-grow space-y-4">
            {/* Button with light border and hover color */}
            <NavLink
              to="/admin/ATKT"
              className="block px-4 py-2 text-black text-center rounded-lg border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-600 transition-colors"
            >
              ATKT
            </NavLink>

            <NavLink
              to="/admin/Revaluation"
              className="block px-4 py-2 text-black text-center rounded-lg border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-600 transition-colors"
            >
              Revaluation
            </NavLink>

            <NavLink
              to="/admin/StudentData"
              className="block px-4 py-2 text-black text-center rounded-lg border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-600 transition-colors"
            >
              Student Data
            </NavLink>

            <NavLink
              to="/admin/UserAcess"
              className="block px-4 py-2 text-black text-center rounded-lg border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-600 transition-colors"
            >
              User Data
            </NavLink>

            {/* Create User Button */}
            <NavLink
              to="/admin/CreateUser"
              className="block px-4 py-2 text-black text-center rounded-lg border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-600 transition-colors mb-4"
            >
              Create User
            </NavLink>
          </nav>

          {/* Logout Button with red background */}
          <div className="p-4">
            <NavLink
              to="/Start"
              className="block px-4 py-2 text-white text-center rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
            >
              Logout
            </NavLink>
          </div>
        </aside>
      )}
    </div>
  );
}

export default AdminSidenav;
