import React, { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import { useFilterContext } from '../../../USER/component/FilterContext';  // Correct the import path based on your setup
import axios from 'axios';

function CreateUser() {
  const { selectedFilters } = useFilterContext();  // Access selected filters from context
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',  // Only one password field
    courseName: '',  // Initially empty, will be set from selectedFilters
    userType: 'USER', // default user type (can be either 'USER' or 'ADMIN')
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const api = process.env.REACT_APP_API;

  // Whenever selectedFilters changes, update the formData state
  useEffect(() => {
    // Automatically fill the courseName field with the selected course from the context
    setFormData((prevState) => ({
      ...prevState,
      courseName: selectedFilters.course || '',  // Set course from context, default to empty if not selected
    }));
  }, [selectedFilters]); // Dependency on selectedFilters to update when course changes

  // Helper function to shuffle a string randomly
  const shuffleString = (str) => {
    const arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];  // Swap elements
    }
    return arr.join('');
  };

  // Generate a password based on first name and last name, ensuring it's at least 8 characters long
  const generatePassword = () => {
    const { firstName, lastName } = formData;

    // Combine first and last name (take first 3 chars from each)
    let basePassword = firstName.substring(0, 3) + lastName.substring(0, 3);

    // Shuffle the base password to ensure randomness
    let shuffledPassword = shuffleString(basePassword);

    // Ensure the password is at least 8 characters long
    if (shuffledPassword.length < 8) {
      const extraChars = '0123456789'; // Add random characters
      while (shuffledPassword.length < 8) {
        const randomIndex = Math.floor(Math.random() * extraChars.length);
        shuffledPassword += extraChars[randomIndex];
      }
    }

    // Final password is generated
    const password = shuffledPassword;  // You can add more suffix/prefix if needed

    // Set the generated password
    setFormData((prevState) => ({
      ...prevState,
      password,  // Set the generated password
    }));
  };

  // Send email using EmailJS
  const sendEmail = async () => {
    const { firstName, lastName, email, courseName, password } = formData;
    const templateParams = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      course: courseName,  // Send course name in the email template
      password: password,  // Send generated password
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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();  

    const { firstName, lastName, email, password, courseName, userType } = formData;

    // Validate the form fields
    if (!firstName || !lastName || !email || !password) {
      alert('Please fill in all the fields before submitting.');
      return;
    }

    // Validate the courseName field
    if (!courseName || courseName === "Select Course") {
      alert('Please select a valid course.');
      return;
    }

    // Prepare payload for API request
    const payload = {
      firstName,
      lastName,
      email,
      dept: courseName,
      role: userType,
      password,
    };

    setLoading(true); 

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(`${api}/api/user/create/${courseName}`, payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      // User creation successful
      setSuccess('User created successfully!');
      console.log('User created successfully:', response.data);

      // Send email after successful user creation
      sendEmail();

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        courseName: selectedFilters.course || '',
        userType: 'USER',
      });

    } catch (err) {
      console.error('Error submitting form:', err);

      // If the error is related to the user already existing
      if (err.response && err.response.data && err.response.data.message === 'User already exists') {
        setError('The user with this email already exists.');
        alert('The user with this email already exists.');
      } else {
        setError(err.response?.data || 'There was an issue with the request. Please try again.');
        alert('Failed to create user. Please try again.');
      }
    } finally {
      setLoading(false);  
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-semibold text-center text-green-600 mb-8">Create User</h2>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8 space-y-6">

        {/* First Name and Last Name in one row */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
        </div>

        {/* Course Name and Email in one row */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="courseName">Course Name</label>
            <input
              type="text"
              id="courseName"
              name="courseName"
              value={formData.courseName}  // This will be auto-filled with course from context
              readOnly  // Make this field read-only
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
        </div>

        {/* Password and Generate Password Button in one row */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="password">Generated Password</label>
            <input
              type="text"
              id="password"
              name="password"
              value={formData.password}  // Display generated password
              readOnly
              className="block w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-gray-200"
            />
          </div>

          <div className="flex items-end justify-start">
            <button
              type="button"
              onClick={generatePassword}
              className="py-2 px-6 text-white bg-blue-600 rounded-md hover:bg-blue-700 w-full"
            >
              Generate Password
            </button>
          </div>
        </div>

        {/* User Type Radio Buttons */}
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2">User Type</label>
          <div className="flex space-x-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="ROLE_USER"
                checked={formData.userType === 'ROLE_USER'}
                onChange={() => setFormData({ ...formData, userType: 'ROLE_USER' })}
                className="form-radio"
              />
              <span className="ml-2">User</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="ROLE_ADMIN"
                checked={formData.userType === 'ROLE_ADMIN'}
                onChange={() => setFormData({ ...formData, userType: 'ROLE_ADMIN' })}
                className="form-radio"
              />
              <span className="ml-2">Admin</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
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
}

export default CreateUser;
