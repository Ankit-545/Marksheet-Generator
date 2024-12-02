import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFilterContext } from './FilterContext'; // Import the useFilterContext hook

function Nav() {
  const { selectedFilters, updateSelectedFilters } = useFilterContext(); // Access and update the context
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

  const navigate = useNavigate();

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const responses = await Promise.all([
          axios.get('http://localhost:8090/api/courses/name'),
          axios.get('http://localhost:8090/api/courses/year'),
        ]);
        
        const [coursesResponse, yearsResponse] = responses;
        setFilters({
          courses: coursesResponse.data,
          years: yearsResponse.data,
          semesters: filters.semesters,
        });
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
    updateSelectedFilters(dropdown, value); // Update the selected filter in the context
    toggleDropdown(dropdown);
  };

  const handleNavigateToAddSyllabus = () => {
    navigate('/AddSyllabus');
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
          <div className="flex space-x-6">
            <NavLink
              to="/CourseDataForm"
              className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300"
              activeClassName="bg-gray-700"
            >
              Create Course
            </NavLink>

            <NavLink
              to="/StudentData"
              className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300"
              activeClassName="bg-gray-700"
            >
              Add Student Data
            </NavLink>

            <button
              onClick={handleNavigateToAddSyllabus}
              className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-700"
            >
              Add Syllabus
            </button>

            {['course', 'year', 'semester'].map((filter) => (
              <div key={filter} className="relative">
                <button
                  onClick={() => toggleDropdown(filter)}
                  className={`rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300 flex items-center space-x-2 ${dropdownOpen[filter] ? 'rounded-b-none' : ''}`}
                >
                  <span>{selectedFilters[filter]}</span>
                  <svg
                    className={`w-4 h-4 transform ${dropdownOpen[filter] ? 'rotate-180' : 'rotate-0'}`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {dropdownOpen[filter] && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                      {getFilterOptions(filter).map((option, index) => (
                        <button
                          key={index}
                          onClick={() => selectOption(filter, option.name || option)}
                          className="block w-full px-4 py-2 text-base text-black hover:bg-gray-700"
                          role="menuitem"
                        >
                          {option.name || option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

           
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
