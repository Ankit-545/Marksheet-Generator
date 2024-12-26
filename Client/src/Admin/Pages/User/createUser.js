import React, { useState } from 'react';
import emailjs from 'emailjs-com';

function CreateUser() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Generate a password
  const generatePassword = () => {
    if (firstName && lastName && email) {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
      const passwordLength = 10;
      let randomPassword = '';
      for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomPassword += characters[randomIndex];
      }
      setPassword(randomPassword);
    } else {
      alert('Please fill in all fields.');
    }
  };

  // Send email using EmailJS
  const sendEmail = () => {
    if (email && password) {
      const templateParams = {
        first_name: firstName,   // User's first name
        last_name: lastName,     // User's last name
        password: password,      // Generated password
        to_email: email          // User's email (dynamic)
      };

      emailjs
        .send(
          'service_l4bb5o9',  // Your EmailJS Service ID
          'template_c2cvo9d',  // Your EmailJS Template ID
          templateParams,      // Template parameters with dynamic data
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
    } else {
      alert('Please generate a password first.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white p-10 rounded-lg shadow-xl w-full max-w-lg">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">Create User</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">First Name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-5 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
              placeholder="Enter First Name"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-5 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
              placeholder="Enter Last Name"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
              placeholder="Enter Email"
            />
          </div>
          <div>
            <button
              onClick={generatePassword}
              className="w-full py-3 px-5 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
            >
              Generate Password
            </button>
          </div>
          {password && (
            <div className="mt-4">
              <h3 className="text-lg font-medium text-gray-800">Generated Password:</h3>
              <p className="text-xl text-gray-900 font-semibold">{password}</p>
            </div>
          )}
          <div>
            <button
              onClick={sendEmail}
              className="w-full py-3 px-5 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
            >
              Save & Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateUser;
