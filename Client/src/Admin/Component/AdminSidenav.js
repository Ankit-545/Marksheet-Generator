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

      {isOpen && (
        <aside className="flex flex-col w-64 h-[92vh] bg-green-600 text-base text-black shadow-lg transition-transform transform">
          <nav className="mt-4 flex-grow">
            {/* Add Create User Button */}
            <NavLink
              to="/admin/CreateUser"
              className="block px-4 py-2 bg-gray-300 hover:bg-gray-700 text-black text-center rounded mb-4"
            >
              Create User
            </NavLink>
          </nav>
          <div className="p-4">
            <NavLink
              to="/Start"
              className="block px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-center rounded"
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
