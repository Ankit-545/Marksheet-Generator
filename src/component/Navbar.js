import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

function Navbar({ selectedFilters, setSelectedFilters }) {
  const [filters, setFilters] = useState({
    courses: [],
    years: [],
    semesters: Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`),
  });
  const [dropdownOpen, setDropdownOpen] = useState({
    course: false,
    year: false,
    semester: false,
  });

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const responses = await Promise.all([
          axios.get('http://localhost:8090/api/courses'),
          axios.get('http://localhost:8090/api/courses/year'),
        ]);
        const [coursesResponse, yearsResponse] = responses;
        setFilters((prevFilters) => ({
          ...prevFilters,
          courses: coursesResponse.data,
          years: yearsResponse.data,
        }));
      } catch (error) {
        console.error('Error fetching filters:', error);
      }
    };

    fetchFilters();
  }, []);

  const toggleDropdown = (dropdown) => {
    setDropdownOpen((prevDropdownOpen) => ({
      ...prevDropdownOpen,
      [dropdown]: !prevDropdownOpen[dropdown],
    }));
  };

  const selectOption = (dropdown, value) => {
    setSelectedFilters((prevFilters) => ({
      ...prevFilters,
      [dropdown]: value,
    }));
    toggleDropdown(dropdown);
  };

  const getFilterOptions = (filter) => {
    switch (filter) {
      case 'course':
        return filters.courses;
      case 'year':
        return filters.years;
      case 'semester':
        return filters.semesters;
      default:
        return [];
    }
  };

  return (
    <nav className="bg-green-600">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-center space-x-6">
          <NavLink
            to="/CourseDataForm"
            className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300"
          >
            Create Course
          </NavLink>

          <NavLink
            to="/AddSyllabus"
            className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-700"
          >
            Add Syllabus
          </NavLink>

          {['course', 'year', 'semester'].map((filter) => (
            <div key={filter} className="relative">
              <button
                onClick={() => toggleDropdown(filter)}
                className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300 flex items-center space-x-2"
              >
                <span>{selectedFilters[filter] || `Select ${filter}`}</span>
              </button>

              {dropdownOpen[filter] && (
                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5">
                  <div className="py-1">
                    {getFilterOptions(filter).map((option, index) => (
                      <a
                        key={index}
                        href="#"
                        onClick={() => selectOption(filter, option.name || option)}
                        className="block px-4 py-2 text-base text-black hover:bg-gray-700"
                      >
                        {option.name || option}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
