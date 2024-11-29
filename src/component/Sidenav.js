import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Sidenav({ onSelect }) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('CourseData'); // Initial active tab

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = (page) => {
    onSelect(page);
    setActiveTab(page); // Set the active tab
  };

  const sidebarItems = [
    { name: 'Syllabus data', link: '/ShowSyllabusData', key: 'CourseData' },
    { name: 'Show Student Data', link: '/ShowStudentData', key: 'ShowStudentData' },
    { name: "Mark Sheet's", link: '/SubjectMarksForm', key: 'SubjectMarksForm' },
  ];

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
            <ul>
              {sidebarItems.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.link}
                    onClick={() => handleLinkClick(item.key)}
                    className={`block px-4 py-2 ${activeTab === item.key ? 'bg-gray-300 rounded' : 'hover:bg-gray-300'} transition duration-200`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-4">
            <Link to="/Start" className="block px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-center rounded">
              Logout
            </Link>
          </div>
        </aside>
      )}
    </div>
  );
}

export default Sidenav;