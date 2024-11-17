import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ShowCourse() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const api = process.env.REACT_APP_API;
  // Replace with the actual API endpoint
 

  // Fetch course data from the API using Axios
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${api}/courses`);
        setData(response.data); // Store fetched data
      } catch (error) {
        setError(error.message); // Set error message in case of failure
      } finally {
        setLoading(false); // Stop loading
      }
    };

    fetchData();
  }, []); // Empty dependency array to run only once on mount

  const tableHeaders = [
    "Course ID",
    "Semester",
    "Subject Name",
    "Subject Code",
    "Internal Marks",
    "Practical Marks",
    "Theory Marks",
    "Min Internal",
    "Min Practical",
    "Min Theory"
  ];

  if (loading) {
    return <div>Loading...</div>; // Show loading message while data is being fetched
  }

  if (error) {
    return <div>Error: {error}</div>; // Display error message if the API request fails
  }

  return (
    <div>
      <h2>Course Information</h2>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            {tableHeaders.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((course, courseIndex) => (
            course.semesters.map((semester, semesterIndex) => (
              semester.subjects.map((subject, subjectIndex) => (
                subject.subjectMarks.map((marks, marksIndex) => (
                  <tr key={`${courseIndex}-${semesterIndex}-${subjectIndex}-${marksIndex}`}>
                    <td>{course.id}</td>
                    <td>{semester.name}</td>
                    <td>{subject.name}</td>
                    <td>{subject.subjectCode || "N/A"}</td>
                    <td>{marks.internal}</td>
                    <td>{marks.practical}</td>
                    <td>{marks.theory}</td>
                    <td>{marks.min_internal}</td>
                    <td>{marks.min_practical}</td>
                    <td>{marks.min_theory}</td>
                  </tr>
                ))
              ))
            ))
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ShowCourse;
