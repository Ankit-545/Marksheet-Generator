import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import { useFilterContext } from '../../USER/component/FilterContext'; // Import the useFilterContext hook

function AdminNav() {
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

  const [adminName, setAdminName] = useState('Admin'); // Default name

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

    const fetchAdminName = async () => {
      try {
        const response = await axios.get('http://localhost:8090/api/admin/name'); // Endpoint to get admin name
        setAdminName(response.data.name); // Assuming the API returns { name: "Admin Name" }
      } catch (error) {
        console.error('Error fetching admin name:', error);
      }
    };

    fetchFilters();
    fetchAdminName();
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
        <div className="flex h-16 items-center justify-between">
          {/* Center Section */}
          <div className="flex space-x-6 mx-auto">
            <NavLink
              to="/admin/CourseDataForm"
              className="rounded-md px-4 py-2 text-base font-medium text-black hover:bg-gray-300"
              activeClassName="bg-gray-700"
            >
              Create Course
            </NavLink>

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

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <svg
              className="w-8 h-8 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 14c3.866 0 7-3.134 7-7S15.866 0 12 0 5 3.134 5 7s3.134 7 7 7zm0 2c-4.418 0-8 1.79-8 4v2h16v-2c0-2.21-3.582-4-8-4z"
              />
            </svg>
            <span className="text-white text-base font-medium">{adminName}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AdminNav;
