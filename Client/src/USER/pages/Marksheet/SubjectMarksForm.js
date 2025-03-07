import React, { useState, useEffect } from "react";
import { useFilterContext } from "../../component/FilterContext";
import axios from "axios";
import * as XLSX from "xlsx"; // Library for parsing Excel files
import { useNavigate } from "react-router-dom";

const SubjectMarksForm = () => {
  const { selectedFilters } = useFilterContext();
  const navigate = useNavigate();

  // State variables
  const [formData, setFormData] = useState({
    courseName: selectedFilters.course || '',  // Initialize with course from context
    academicYear: selectedFilters.year || '',  // Initialize with year from context
    semester: selectedFilters.semester || '',  // Initialize with semester from context
    file: null,
  });
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedSubjectName, setSelectedSubjectName] = useState("");
  const [excelData, setExcelData] = useState({});
  const [selectedDataType, setSelectedDataType] = useState(""); // New state to store selected data type (Theory/Practical/Internal)
  const [isDataSent, setIsDataSent] = useState({});
  
  // State for remaining time
  const [timeLeft, setTimeLeft] = useState("");

  // Effect to update `formData` when `selectedFilters` change
  useEffect(() => {
    if (selectedFilters.course && selectedFilters.year && selectedFilters.semester) {
      setFormData({
        courseName: selectedFilters.course,
        academicYear: selectedFilters.year,
        semester: selectedFilters.semester,
      });

      fetchSubjects(selectedFilters.course, selectedFilters.year, selectedFilters.semester);
    }
  }, [selectedFilters]);

  // Fetch subjects from API
  const fetchSubjects = async (courseName, academicYear, semester) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('jwtToken');
      const email = localStorage.getItem('userEmail');
      const response = await axios.get(
        `${process.env.REACT_APP_API}/api/user/subjectCode/${email}`,{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data?.length > 0) {
        console.log("Subject Name", response.data);
        setSubjects(response.data);
      } else {
        setSubjects([]);
        setError("No subjects available for the selected filters.");
      }
    } catch (err) {
      console.error("Error fetching subjects:", err);
      setError("Failed to fetch subjects. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Excel file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file?.name.endsWith(".xlsx")) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const workbook = XLSX.read(evt.target.result, { type: "binary" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // Save Excel data for the selected subject
        setExcelData((prev) => ({
          ...prev,
          [selectedSubjectName]: data,
        }));
      };
      reader.readAsBinaryString(file);
    } else {
      alert("Please upload a valid Excel file.");
    }
  };

  // Navigate to the ViewExcelData page
  const handleViewData = () => {
    console.log("Viewing data for subject:", {
      subjectCode: selectedSubjectName,
      excelData: excelData[selectedSubjectName],
      ...formData,
      selectedDataType,
    });

    navigate("/home/ViewExcelData", {
      state: {
        subjectCode: selectedSubjectName,
        excelData: excelData[selectedSubjectName],
        ...formData,
        selectedDataType, // Pass selected data type as well
      },
    });
  };

  // Function to fetch the time remaining from the API
  const fetchRemainingTime = async () => {
    try {
      const token = localStorage.getItem('jwtToken');  // Get the JWT token from localStorage
      const response = await axios.get(
        `${process.env.REACT_APP_API}/api/courses/time/${formData.courseName}/${formData.academicYear}/${formData.semester}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,  // Add authorization header if needed
          },
        }
      );
      
      setTimeLeft(response.data); // Set the time left from the response
    } catch (err) {
      console.error("Error fetching time left:", err);
    }
  };

  // Fetch time every minute
  useEffect(() => {
    fetchRemainingTime(); // Fetch immediately on mount

    const interval = setInterval(() => {
      fetchRemainingTime(); // Fetch every minute
    }, 10000); // 60000 ms = 1 minute

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [formData.courseName, formData.academicYear, formData.semester]);

  return (
    <div className="container mx-auto p-6 max-w-4xl max-h-max overflow-y-hidden">
      {/* Display the time left at the top */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-red-600">Time Left: {timeLeft}</h3>
      </div>

      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Enter Marks</h2>

      <div className="bg-white shadow-lg rounded-lg p-6">
        {/* Display form data */}
        {Object.entries(formData).map(([key, value]) => (
          <div key={key} className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              {key.replace(/([A-Z])/g, " $1").toUpperCase()}
            </label>
            <input
              type="text"
              value={value}
              readOnly
              className="w-full bg-gray-100 p-3 rounded-md border"
            />
          </div>
        ))}

        {/* Loading and error states */}
        {loading && <p className="text-gray-500 text-center">Loading...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {/* Subject selection */}
        {subjects.length > 0 && (
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Select Subject
            </label>
            <select
              value={selectedSubjectName}
              onChange={(e) => setSelectedSubjectName(e.target.value)}
              className="w-full border p-3 rounded-md"
            >
              <option value="" disabled>
                Choose a Subject
              </option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Dropdown to select the data type (Theory/Internal/Practical) */}
        {selectedSubjectName && (
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Select Data Type
            </label>
            <select
              value={selectedDataType}
              onChange={(e) => setSelectedDataType(e.target.value)}
              className="w-full border p-3 rounded-md"
            >
              <option value="" disabled>
                Choose a Data Type
              </option>
              <option value="theory">Theory</option>
              <option value="practical">Practical</option>
              <option value="internal">Internal</option>
            </select>
          </div>
        )}

        {/* File upload and view data */}
        {selectedSubjectName && (
          <div className="bg-gray-50 p-4 rounded-md shadow-sm border">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Selected Subject: {selectedSubjectName}
            </h3>
            <input
              type="file"
              accept=".xlsx"
              onChange={handleFileChange}
              className="mb-3 block w-full border p-2 rounded-md"
            />
            <div className="flex space-x-4">
              <button
                onClick={handleViewData}
                disabled={!excelData[selectedSubjectName]}
                className={`py-2 px-4 text-white bg-green-600 rounded-md hover:bg-green-700 ${
                  !excelData[selectedSubjectName]
                    ? "cursor-not-allowed opacity-50"
                    : ""
                }`}
              >
                View Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectMarksForm;
