// UserContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create User Context
const UserContext = createContext();

// 2. User Context Provider
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user data from localStorage on page load
  useEffect(() => {
    const storedUser = localStorage.getItem('userData');
    if (storedUser) {
      setUser(JSON.parse(storedUser));  // Set the user data from localStorage
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('userData', JSON.stringify(userData));  // Save to localStorage
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userData');  // Clear user data from localStorage
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// 3. Custom hook to use the UserContext
export const useUser = () => useContext(UserContext);
