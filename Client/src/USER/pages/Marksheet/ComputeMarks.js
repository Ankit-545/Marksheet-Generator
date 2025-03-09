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

  const [marksData, setMarksData] = useState({
    courseName: selectedFilters.course || '',
    academicYear: selectedFilters.year || '',
    semester: selectedFilters.semester || '',
    university: '',
    collegeName: '',
    collegeAddress: '',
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
    setMarksData(prevData => ({ ...prevData, [name]: value }));
  };

  const computeMarks = async () => {
    setLoading(true);
    setResultMessage("");
    try {
      const payload = { ...marksData, ...images };
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        `http://localhost:8090/api/student/computeMarks/${marksData.courseName}/${marksData.academicYear}`,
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

  return (
    <div className="container mx-auto p-6 max-w-4xl h-screen overflow-y-auto">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Generate MarkSheet</h2>

      <div className="bg-white shadow-lg rounded-lg p-6">
        {["courseName", "academicYear", "semester"].map((field, idx) => (
          <div key={idx} className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">{field.replace(/([A-Z])/g, ' $1')}</label>
            <input
              type="text"
              value={marksData[field]}
              readOnly
              className="w-full bg-gray-100 p-3 rounded-md border"
            />
          </div>
        ))}

        {/* Input for university, college name, and address */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          {["university", "collegeName", "collegeAddress"].map((field, idx) => (
            <div key={idx}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{field.replace(/([A-Z])/g, ' $1')}</label>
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

        {/* Image Uploads */}
        <div className="mb-6">
          <h3 className="text-red-500">* Please Upload The Digital Signatures</h3>
          {imageFields.map((field, idx) => (
            <div key={idx} className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-1">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type="file"
                onChange={(e) => handleImageUpload(e, field)}
                className="w-full p-3 rounded-md border"
              />
              {images[field] && (
                <div className="mt-4">
                  <img
                    src={images[field]}
                    alt={field}
                    className="w-24 h-24 object-cover rounded"
                  />
                  <button onClick={() => openPreview(images[field])} className="mt-2 text-blue-600">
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
