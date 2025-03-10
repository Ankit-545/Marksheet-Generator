import React, { useState, useEffect } from "react";
import axios from "axios";
import { useFilterContext } from "../../component/FilterContext";

const imageFields = [
  "sealUniversity",
  "checkedBy",
  "principal",
  "directorBOEE",
  "collegeLogo",
  "universityLogo",
];

function ComputeMarks() {
  const { selectedFilters } = useFilterContext();

  const getCurrentAcademicYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const nextYear = currentYear + 1;
    return `${currentYear}-${nextYear.toString().slice(-2)}`;
  };

  const [marksData, setMarksData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
    university: '',
    collegeName: '',
    collegeAddress: '',
    place: '',
    date: '',  // Empty initially, user will input the date in dd-mm-yyyy format
    academicYearMarks: '',
    currentYear: '',
    examAppearYear: '',  // For Exam Appear Year
  });

  const [images, setImages] = useState({});
  const [resultMessage, setResultMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setMarksData(prevData => ({
      ...prevData,
      courseName: selectedFilters.course || prevData.courseName,
      academicYear: selectedFilters.year || prevData.academicYear,
      semester: selectedFilters.semester || prevData.semester,
      currentYear: selectedFilters.year || getCurrentAcademicYear(),
    }));
  }, [selectedFilters]);

  const handleImageUpload = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prevImages => ({ ...prevImages, [fieldName]: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle Exam Appear Year input to ensure it's in yyyy/yy format
    if (name === "examAppearYear") {
      let formattedValue = value.replace(/\D/g, ""); // Remove non-numeric characters

      // Automatically insert "/" between the full year and the last two digits
      if (formattedValue.length > 4) {
        formattedValue = `${formattedValue.slice(0, 4)}/${formattedValue.slice(4, 6)}`;
      }
      setMarksData(prevData => ({ ...prevData, [name]: formattedValue }));
    } else {
      setMarksData(prevData => ({ ...prevData, [name]: value }));
    }
  };

  const computeMarks = async () => {
    setLoading(true);
    setResultMessage("");
    try {
      const payload = { ...marksData, ...images };
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `${process.env.REACT_APP_API}/api/student/computeMarks/${marksData.courseName}/${marksData.academicYear}/${marksData.semester}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResultMessage(response.data?.message || "Marks computed successfully.");
    } catch (err) {
      console.error("Error computing marks:", err);
      setResultMessage("Failed to compute marks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openPreview = (image) => {
    setSelectedImage(image);
    setShowPreview(true);
  };

  const closePreview = () => {
    setShowPreview(false);
    setSelectedImage(null);
  };

  // Helper function to capitalize the first letter of each word
  const capitalizeWords = (str) => {
    return str
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Get today's date in the required format (yyyy-mm-dd)
  const getTodaysDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, "0");
    const day = today.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Get a range of years for the year picker
  const getYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const startYear = 1900;
    const yearOptions = [];

    for (let year = currentYear; year >= startYear; year--) {
      yearOptions.push(year);
    }
    return yearOptions;
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl h-screen overflow-y-auto">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Generate MarkSheet</h2>

      <div className="bg-white shadow-lg rounded-lg p-6">
        {/* Display basic info (non-editable fields) */}
        {["courseName", "academicYear", "semester", "place"].map((field, idx) => (
          <div key={idx} className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              {capitalizeWords(field.replace(/([A-Z])/g, ' $1'))}
            </label>
            <input
              type="text"
              name={field}
              value={marksData[field]}
              onChange={handleInputChange}
              className="w-full p-3 rounded-md border"
              readOnly={field === 'courseName' || field === 'semester' || field === 'academicYear'}
            />
          </div>
        ))}

        {/* Date input field (date picker) */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={marksData.date}
            onChange={handleInputChange}
            min={getTodaysDate()} // Disable previous dates
            className="w-full p-3 rounded-md border"
          />
        </div>

        {/* Year Picker (using select dropdown) */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Year</label>
          <select
            name="examAppearYear"
            value={marksData.examAppearYear}
            onChange={handleInputChange}
            className="w-full p-3 rounded-md border"
          >
            <option value="">Select Year</option>
            {getYearOptions().map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* University, College Name */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          {["university", "collegeName"].map((field, idx) => (
            <div key={idx}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {capitalizeWords(field.replace(/([A-Z])/g, ' $1'))}
              </label>
              <input
                type="text"
                name={field}
                value={marksData[field]}
                onChange={handleInputChange}
                className="w-full p-3 rounded-md border"
              />
            </div>
          ))}
        </div>

        {/* College Address */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">College Address</label>
          <textarea
            name="collegeAddress"
            value={marksData.collegeAddress}
            onChange={handleInputChange}
            rows="4"
            className="w-full p-3 rounded-md border"
            placeholder="Enter the college address here..."
          />
        </div>

        {/* Image Uploads */}
        <div className="mb-6 grid grid-cols-2 gap-6">
          <h3 className="col-span-2 text-red-500 mb-4">* Please Upload The Digital Signatures</h3>
          {imageFields.map((field, idx) => (
            <div key={idx} className="mb-6 flex flex-col items-center">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {capitalizeWords(field.replace(/([A-Z])/g, ' $1'))}
              </label>
              <input
                type="file"
                onChange={(e) => handleImageUpload(e, field)}
                className="w-full p-3 rounded-md border mb-2"
              />
              {images[field] && (
                <div className="mt-4">
                  <img
                    src={images[field]}
                    alt={field}
                    className="w-24 h-24 object-cover rounded mb-2"
                  />
                  <button onClick={() => openPreview(images[field])} className="text-blue-600">
                    View
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {loading && <p className="text-center text-gray-500">Computing...</p>}

        {resultMessage && (
          <div className="mb-6 mt-4 text-center text-lg font-semibold">
            <p className="text-gray-700">{resultMessage}</p>
          </div>
        )}

        <div className="flex justify-center space-x-4">
          <button
            onClick={computeMarks}
            disabled={loading}
            className={`py-2 px-4 text-white bg-green-600 rounded-md hover:bg-green-700 ${loading ? "cursor-not-allowed opacity-50" : ""}`}
          >
            Generate MarkSheet
          </button>
        </div>
      </div>

      {/* Image Preview Pop-up */}
      {showPreview && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg max-w-lg">
            <img src={selectedImage} alt="Preview" className="w-full h-auto mb-4" />
            <div className="flex justify-end">
              <button onClick={closePreview} className="px-4 py-2 bg-red-600 text-white rounded-md">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComputeMarks;
