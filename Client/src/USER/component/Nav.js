import React, { useState, useEffect } from 'react';
import { NavLink, useLocation , useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFilterContext } from './FilterContext'; // Import the useFilterContext hook
import { useUser } from "../../Context/UserContext";  // Access user data from context
function Nav() {


  const location = useLocation();
  const { user, logout } = useUser();  // Assuming you are getting the user context here
  const [userData, setUserData] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);        
  const navigate = useNavigate();  

  const email = localStorage.getItem('userEmail');
  const token = localStorage.getItem('jwtToken');


  const { selectedFilters, updateSelectedFilters } = useFilterContext(); // Access and update the context
  const [filters, setFilters] = useState({
    courses: [],
    years: [],
    semesters: Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`),
  });

  const [dropdownOpen, setDropdownOpen] = useState({
    student: false,
    syllabus: false,
    marksheet: false,
    course: false,
    year: false,
    semester: false,
  });



  // Fetch the filter data
  useEffect(() => {
    const fetchFilters = async () => {
      try {
const token = localStorage.getItem('jwtToken'); // Retrieve the token from localStorage

const responses = await Promise.all([
  axios.get(`http://localhost:8090/api/user/course/${email}`, {
    headers: {
      Authorization: `Bearer ${token}`, // Set Authorization header with JWT token
    },
  }),
  axios.get('http://localhost:8090/api/courses/year', {
    headers: {
      Authorization: `Bearer ${token}`, // Add Authorization header
      
    },
  }),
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
  }, [filters.semesters]);

  // Function to update dropdown based on current location
  const updateDropdownFromRoute = () => {
    const path = location.pathname;

    if (path.includes('/home/StudentData')) {
      updateSelectedFilters('student', 'Add Student');
      updateSelectedFilters('syllabus', 'Syllabus');
      updateSelectedFilters('marksheet', 'Marksheet');
    } else if (path.includes('/home/ShowStudentData')) {
      updateSelectedFilters('student', 'See Student');
      updateSelectedFilters('syllabus', 'Syllabus');
      updateSelectedFilters('marksheet', 'Marksheet');
    } else if (path.includes('/home/AddSyllabus')) {
      updateSelectedFilters('syllabus', 'Add Syllabus');
      updateSelectedFilters('student', 'Student');
      updateSelectedFilters('marksheet', 'Marksheet');
    } else if (path.includes('/home/ShowSyllabusData')) {
      updateSelectedFilters('syllabus', 'See Syllabus');
      updateSelectedFilters('student', 'Student');
      updateSelectedFilters('marksheet', 'Marksheet');
    } else if (path.includes('/home/SubjectMarksForm')) {
      updateSelectedFilters('marksheet', 'Add Marks');
      updateSelectedFilters('student', 'Student');
      updateSelectedFilters('syllabus', 'Syllabus');
    } else if (path.includes('/home/ComputeMarks')) {
      updateSelectedFilters('marksheet', 'Generate Marksheet');
      updateSelectedFilters('student', 'Student');
      updateSelectedFilters('syllabus', 'Syllabus');
    } else {
      // Reset dropdowns to default when not on these pages
      updateSelectedFilters('student', 'Student');
      updateSelectedFilters('syllabus', 'Syllabus');
      updateSelectedFilters('marksheet', 'Marksheet');
    }
  };

  useEffect(() => {
    updateDropdownFromRoute(); // Update dropdown when route changes
  }, [location]); // Re-run on location change

  // Function to toggle dropdown visibility
  const toggleDropdown = (dropdown) => {
    setDropdownOpen((prev) => {
      const newState = { ...prev, [dropdown]: !prev[dropdown] };
      return Object.keys(newState).reduce((acc, key) => {
        acc[key] = key === dropdown ? newState[key] : false;
        return acc;
      }, {}); // Close all dropdowns except the one that was clicked
    });
  };



  // Profile function triggered when profile button is clicked
  const profile = async () => {
    try {
      if (email && token) {
        const response = await axios.get(`${process.env.REACT_APP_API}/api/user/get/${email}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        setUserData(response.data);
        localStorage.setItem('userData', JSON.stringify(response.data)); // Save user data to localStorage
        navigate('/home/UserProfileView');  // Redirect to UserProfileView page
      } else {
        setError('No email or token found in localStorage');
        setLoading(false);
      }
    } catch (err) {
      setError('Failed to fetch user data');
      setLoading(false);
      console.error('Error fetching user data:', err);
    }
  };


  // Select option from dropdown
  const selectOption = (dropdown, value) => {
    updateSelectedFilters(dropdown, value); // Update the selected filter in the context
    toggleDropdown(dropdown); // Close the dropdown after selection
  };

  // Get filter options based on the dropdown type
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
        <div className="flex h-16 items-center justify-between space-x-6">
          <div className="flex space-x-6">
            {/* Home Button */}
            <NavLink
              to="/home"
              className="text-black text-sm font-medium hover:bg-gray-700 px-4 py-2 rounded-md"
            >
              Home
            </NavLink>

            {/* Student Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('student')}
                className="rounded-md px-4 py-2 text-sm font-medium text-black hover:bg-gray-300 flex items-center space-x-2"
              >
                <span>{selectedFilters.student || 'Student'}</span>
                <svg
                  className={`w-4 h-4 transform ${dropdownOpen.student ? 'rotate-180' : 'rotate-0'}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {dropdownOpen.student && (
                <div className="absolute mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5 z-50">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {['Student', 'Add Student', 'See Student'].map((option, index) => (
                      <NavLink
                        key={index}
                        to={option === 'Add Student' ? '/home/StudentData' : option === 'See Student' ? '/home/ShowStudentData' : '#'}
                        onClick={() => selectOption('student', option)}
                        className="block w-full px-4 py-2 text-sm text-black hover:bg-gray-700"
                        role="menuitem"
                      >
                        {option}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Syllabus Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('syllabus')}
                className="rounded-md px-4 py-2 text-sm font-medium text-black hover:bg-gray-300 flex items-center space-x-2"
              >
                <span>{selectedFilters.syllabus || 'Syllabus'}</span>
                <svg
                  className={`w-4 h-4 transform ${dropdownOpen.syllabus ? 'rotate-180' : 'rotate-0'}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {dropdownOpen.syllabus && (
                <div className="absolute mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5 z-50">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {['Syllabus', 'Add Syllabus', 'See Syllabus'].map((option, index) => (
                      <NavLink
                        key={index}
                        to={option === 'Add Syllabus' ? '/home/AddSyllabus' : option === 'See Syllabus' ? '/home/ShowSyllabusData' : '#'}
                        onClick={() => selectOption('syllabus', option)}
                        className="block w-full px-4 py-2 text-sm text-black hover:bg-gray-700"
                        role="menuitem"
                      >
                        {option}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Marksheet Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('marksheet')}
                className="rounded-md px-4 py-2 text-sm font-medium text-black hover:bg-gray-300 flex items-center space-x-2"
              >
                <span>{selectedFilters.marksheet || 'Marksheet'}</span>
                <svg
                  className={`w-4 h-4 transform ${dropdownOpen.marksheet ? 'rotate-180' : 'rotate-0'}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {dropdownOpen.marksheet && (
                <div className="absolute mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5 z-50">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {['Marksheet', 'Add Marks', 'Generate Marksheet'].map((option, index) => (
                      <NavLink
                        key={index}
                        to={option === 'Add Marks' ? '/home/SubjectMarksForm' : option === 'Generate Marksheet' ? '/home/ComputeMarks' : '#'}
                        onClick={() => selectOption('marksheet', option)}
                        className="block w-full px-4 py-2 text-sm text-black hover:bg-gray-700"
                        role="menuitem"
                      >
                        {option}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Filter Dropdowns (Course, Year, Semester) */}
            {['course', 'year', 'semester'].map((filter) => (
              <div key={filter} className="relative">
                <button
                  onClick={() => toggleDropdown(filter)}
                  className="rounded-md px-4 py-2 text-sm font-medium text-black hover:bg-gray-300 flex items-center space-x-2"
                >
                  <span>{selectedFilters[filter] || `Select ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}</span>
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
                  <div className="absolute mt-2 w-48 rounded-md shadow-lg bg-green-600 ring-1 ring-gray-300 ring-opacity-5 z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                      {getFilterOptions(filter).map((option, index) => (
                        <button
                          key={index}
                          onClick={() => selectOption(filter, option.name || option)}
                          className="block w-full px-4 py-2 text-sm text-black hover:bg-gray-700"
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

          {/* Profile Icon */}
          <div className="ml-4">
            <NavLink
              to="/home/UserProfileView"
              className="flex items-center justify-center w-8 h-8 bg-gray-300 rounded-full text-black"
              onClick={profile}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
                className="w-5 h-5"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zM12 14c-3.31 0-6 2.69-6 6v2h12v-2c0-3.31-2.69-6-6-6z" />
              </svg>
            </NavLink>
          </div>
          {email}
        </div>
      </div>
    </nav>
  );
}

export default Nav;
