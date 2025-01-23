import React, { useState, useEffect } from 'react';
import { NavLink , useLocation , useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFilterContext } from '../../USER/component/FilterContext'; // Import the useFilterContext hook
import { useUser } from "../../Context/UserContext";  // Access user data from context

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


  const location = useLocation();
  const { user, logout } = useUser();  // Assuming you are getting the user context here
  const [userData, setUserData] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);        
  const navigate = useNavigate();  

  const email = localStorage.getItem('userEmail');
  const token = localStorage.getItem('jwtToken');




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
        navigate('/admin/AdminProfile');  // Redirect to UserProfileView page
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



  const [adminName, setAdminName] = useState('Admin'); // Default name

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const token  = localStorage.getItem('jwtToken');
        const responses = await Promise.all([
          axios.get('http://localhost:8090/api/courses/name',{
            headers: {
              Authorization: `Bearer ${token}`, // Add Authorization header
            },
          }),
          axios.get('http://localhost:8090/api/courses/year',{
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

        {/* Profile Icon */}
                  <div className="ml-4">
                    <NavLink
                      to="/admin/AdminProfile"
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

export default AdminNav;
