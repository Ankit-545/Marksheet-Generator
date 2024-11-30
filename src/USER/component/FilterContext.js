// FilterContext.js
import React, { createContext, useContext, useState } from 'react';

// Create the Filter Context
const FilterContext = createContext();

// Filter Provider to provide the state across components
export const FilterProvider = ({ children }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    course: 'Select Course',
   year: 'Select Year',
    semester: 'Select Semester',
  });

  const updateSelectedFilters = (filterName, value) => {
    setSelectedFilters((prevFilters) => ({
      ...prevFilters,
      [filterName]: value,
    }));
  };

  return (
    <FilterContext.Provider value={{ selectedFilters, updateSelectedFilters }}>
      {children}
    </FilterContext.Provider>
  );
};

// Custom hook to use the Filter context
export const useFilterContext = () => useContext(FilterContext);
