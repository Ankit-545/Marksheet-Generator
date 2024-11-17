import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

function CourseData() {
  const [fileData, setFileData] = useState([]);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const binaryStr = e.target.result;
        const workbook = XLSX.read(binaryStr, { type: 'binary' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" });
        setFileData(data);
        setFileUploaded(true);
      } catch (error) {
        setError('Error parsing file');
      }
    };
    
    reader.readAsBinaryString(file);
  };

  const handleInputChange = (rowIndex, colIndex, value) => {
    const updatedData = [...fileData];
    updatedData[rowIndex][colIndex] = value;
    setFileData(updatedData);
  };

  const handleSubmit = () => {
    if (!fileData.length) return;
    console.log("Submitted data:", fileData);
    // Add your submit logic here (e.g., API call to save data)
  };

  useEffect(() => {
    if (error) {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="p-4">
      {fileUploaded && (
        <button onClick={handleSubmit} className="mb-4 bg-blue-500 text-white p-2 rounded">
          Submit Changes
        </button>
      )}

      <input 
        type="file" 
        accept=".xls,.xlsx" 
        onChange={handleFileUpload} 
        className={`mb-4 ${fileUploaded ? 'hidden' : 'block'}`}
      />

      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      {fileUploaded && (
        <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="min-w-full border-collapse border border-gray-300" style={{ tableLayout: 'fixed' }}>
              <thead>
                <tr>
                  {fileData[0]?.map((header, colIndex) => (
                    <th key={colIndex} className="border border-gray-300 px-4 py-2" style={{ minWidth: '150px' }}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fileData.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex} className="border border-gray-300">
                    {row.map((cell, colIndex) => (
                      <td key={colIndex} className="border border-gray-300 px-4 py-2">
                        <input 
                          type="text" 
                          value={cell} 
                          onChange={(e) => handleInputChange(rowIndex + 1, colIndex, e.target.value)} 
                          className="w-full border border-gray-400 rounded"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default CourseData;