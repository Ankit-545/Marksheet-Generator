import React, { useState } from 'react';
import * as XLSX from 'xlsx';

function Exeltoform() {
  const [data, setData] = useState([]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Assuming the first sheet is the one to use
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert the sheet to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        setData(jsonData); // Store all data in state
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleCellChange = (rowIndex, cellIndex, value) => {
    const updatedData = [...data];
    updatedData[rowIndex + 1][cellIndex] = value; // +1 to account for header row
    setData(updatedData);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Convert table data to JSON format
    const headers = data[0];
    const jsonData = data.slice(1).map(row => {
      const rowData = {};
      headers.forEach((header, index) => {
        rowData[header] = row[index];
      });
      return rowData;
    });

    // Log the JSON data to the console
    console.log("Submitted data in JSON format:", JSON.stringify(jsonData, null, 2));

    // Send JSON data to Spring Boot backend
    try {
      const response = await fetch('http://localhost:8080/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jsonData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Data saved successfully:", result);
      } else {
        console.error("Failed to save data");
      }
    } catch (error) {
      console.error("Error occurred while saving data:", error);
    }
  };

  return (
    <div>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileChange} />
      {data.length > 0 && (
        <form onSubmit={handleSubmit}>
          <table border="2" style={{ marginTop: '20px', width: '100%', textAlign: 'left' }}>
            <thead>
              <tr>
                {data[0].map((header, index) => (
                  <th key={index}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <input
                        type="text"
                        value={cell}
                        onChange={(e) => handleCellChange(rowIndex, cellIndex, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <button type="submit" style={{ marginTop: '10px' }}>Submit</button>
        </form>
      )}
    </div>
  );
}

export default Exeltoform;
