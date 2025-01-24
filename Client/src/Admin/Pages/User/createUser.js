import React, { useState, useEffect } from "react";
import { useFilterContext } from "../../../USER/component/FilterContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import emailjs from "emailjs-com"; // Importing emailjs

const CreateUser = () => {
  const { selectedFilters } = useFilterContext();
  const navigate = useNavigate();

  // State variables
  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
    subjectName: [],  // Store only the subject names
    subjectCode: [],  // Store only the subject codes
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    userType: 'ROLE_USER', // Default user type
  });

  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [subjectsFetchedSuccessfully, setSubjectsFetchedSuccessfully] = useState(true); // Track subject fetch status

  // Effect to update `formData` when `selectedFilters` change
  useEffect(() => {
    if (selectedFilters.course && selectedFilters.year && selectedFilters.semester) {
      setFormData({
        ...formData,
        courseName: selectedFilters.course,
        academicYear: selectedFilters.year,
        semester: selectedFilters.semester,
      });
    }
  }, [selectedFilters]);

  // Effect to fetch subjects whenever course, year, or semester changes
  useEffect(() => {
    if (formData.courseName && formData.academicYear && formData.semester) {
      fetchSubjects();
    }
  }, [formData.courseName, formData.academicYear, formData.semester]);

  // Fetch subjects from API
  const fetchSubjects = async () => {
    setLoading(true);
    setError(null);
    setSubjectsFetchedSuccessfully(true); // Reset the success state before fetching

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        `${process.env.REACT_APP_API}/${formData.courseName}/${formData.academicYear}/syllabus/${formData.semester}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data?.length > 0) {
        setSubjects(response.data); // Set subjects if available
        setSubjectsFetchedSuccessfully(true); // Set fetch success
      } else {
        setSubjects([]); // Clear the subject list if no subjects are found
        setSubjectsFetchedSuccessfully(false); // Mark as failed
      }
    } catch (err) {
      console.error("Error fetching subjects:", err);
      setError("Failed to fetch subjects. Please try again.");
      setSubjectsFetchedSuccessfully(false); // Mark as failed
    } finally {
      setLoading(false);
    }
  };

  // Handle checkbox change for selecting multiple subjects
  const handleSubjectChange = (e, subject) => {
    const { checked } = e.target;
    setFormData((prevState) => {
      let updatedSubjectNames = [...prevState.subjectName];
      let updatedSubjectCodes = [...prevState.subjectCode];
      
      if (checked) {
        // Add subject name and subject code
        updatedSubjectNames.push(subject.name);
        updatedSubjectCodes.push(subject.subjectCode);
      } else {
        // Remove subject name and subject code
        updatedSubjectNames = updatedSubjectNames.filter(name => name !== subject.name);
        updatedSubjectCodes = updatedSubjectCodes.filter(code => code !== subject.subjectCode);
      }

      return {
        ...prevState,
        subjectName: updatedSubjectNames,
        subjectCode: updatedSubjectCodes,
      };
    });
  };

  // Generate Random Password based on first name, last name, and email
  const generatePassword = () => {
    const { firstName, lastName, email } = formData;
    if (firstName && lastName && email) {
      const randomString = `${firstName.slice(0, 3)}${lastName.slice(0, 3)}${email.slice(0, 3)}${Math.floor(Math.random() * 1000)}`;
      const password = randomString.toLowerCase();
      setFormData((prevState) => ({
        ...prevState,
        password,
      }));
    } else {
      alert("Please fill in first name, last name, and email before generating a password.");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstName, lastName, email, password, courseName, academicYear, semester, subjectName, subjectCode, userType } = formData;

    if (!firstName || !lastName || !email || !password || subjectName.length === 0) {
      alert("Please fill in all the fields before submitting.");
      return;
    }

    const subject = [...new Set(subjectName)];
    const sem = [semester];
    
    // Log all the data to the console
    console.log("Form Data Submitted:");
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Course Name:", courseName);
    console.log("Academic Year:", academicYear);
    console.log("Semester:", sem);
    console.log("Subject Names:", subject); // Only log subject names
    console.log("Subject Codes:", subjectCode); // Only log subject codes
    console.log("User Type:", userType);

    const payload = {
      firstName,
      lastName,
      email,
      dept: courseName,
      role: userType, // Include role in the payload
      password,
      academicYear,
      sem,
      subject,
      subjectCode, // Subject Codes to be saved
    };

    setLoading(true);

    try {
      const token = localStorage.getItem('jwtToken');
      console.log("Payyloadd : ",payload);
      const response = await axios.post(`${process.env.REACT_APP_API}/api/user/create/${courseName}`, payload, {
        headers: {
       
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Form data submitted:", payload); // Log the full form details

      alert('User created successfully!');
      sendEmail();

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        courseName: selectedFilters.course || '',
        academicYear: selectedFilters.academicYear || '',
        semester: selectedFilters.semester || '',
        subjectName: [],  // Reset subjectName to empty array
        subjectCode: [],  // Reset subjectCode to empty array
        userType: 'ROLE_USER', // Reset userType to 'USER'
      });
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('There was an issue with the request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Send email using EmailJS
  const sendEmail = async () => {
    const { firstName, lastName, email, courseName, academicYear, semester, password } = formData;
    const templateParams = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      course: courseName,
      academic_year: academicYear,
      semester: semester,
      password: password,
      to_email: email,
    };

    try {
      emailjs
        .send(
          'service_l4bb5o9',  // Your EmailJS Service ID
          'template_c2cvo9d',  // Your EmailJS Template ID
          templateParams,
          'AVRkAgNMyn1MRFljV'  // Your EmailJS User ID
        )
        .then(
          (response) => {
            console.log('SUCCESS!', response.status, response.text);
            alert('Email sent successfully!');
          },
          (err) => {
            console.error('FAILED...', err);
            alert('Failed to send email. Please try again.');
          }
        );
    } catch (err) {
      console.error('Failed to send email:', err);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Create User</h2>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8 space-y-6">
        {/* Course, Year, Semester in One Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Course</label>
            <input
              type="text"
              value={formData.courseName}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Year</label>
            <input
              type="text"
              value={formData.academicYear}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Semester</label>
            <input
              type="text"
              value={formData.semester}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md"
            />
          </div>
        </div>

        {/* Select Subjects with Checkboxes */}
        {subjectsFetchedSuccessfully && subjects.length > 0 && (
          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Select Subjects</label>
            <div>
              {subjects.map((subject) => (
                <div key={subject.subjectCode} className="mb-2">
                  <input
                    type="checkbox"
                    id={subject.subjectCode}
                    value={subject.subjectCode}
                    onChange={(e) => handleSubjectChange(e, subject)}
                    className="mr-2"
                  />
                  <label htmlFor={subject.subjectCode}>
                    {subject.subjectCode} - {subject.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* First Name and Last Name in One Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">First Name</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Last Name</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md"
              required
            />
          </div>
        </div>

        {/* Email and Role in One Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Role Field */}
          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">Role</label>
            <select
              value={formData.userType}
              onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md"
            >
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>
          </div>
        </div>

        {/* Password Generator in its own row */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2">Password</label>
          <div className="flex items-center w-full space-x-4">
            <input
              type="text"
              value={formData.password}
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md"
            />
            <button
              type="button"
              onClick={generatePassword}
              className="bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg transition-all"
              disabled={!formData.firstName || !formData.lastName || !formData.email}
            >
              Generate Password
            </button>
          </div>
        </div>

        {/* Submit button */}
        <div className="text-center">
          <button
            type="submit"
            className="py-2 px-6 text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;
