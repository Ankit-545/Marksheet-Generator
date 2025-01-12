import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const DownloadTemplate = () => {
  const handleDownload = () => {
    // Define data for each sheet
    const syllabusData = [
      ["Course Code", "Course Name", "Semester", "Credits", "Topics"],
      ["CS101", "Data Structures", "1", "4", "Arrays, Linked Lists"],
    ];
    const studentData = [
      ["Student ID", "Full Name", "Date of Birth", "Enrollment Number", "Year", "Semester"],
      ["101", "Akash Sharma", "2001-05-12", "ENR2023001", "1", "1"],
    ];
    const marksData = [
      ["Student ID", "Course Code", "Marks Obtained", "Total Marks", "Grade"],
      ["101", "CS101", "85", "100", "A"],
    ];

    // Create sheets
    const syllabusSheet = XLSX.utils.aoa_to_sheet(syllabusData);
    const studentSheet = XLSX.utils.aoa_to_sheet(studentData);
    const marksSheet = XLSX.utils.aoa_to_sheet(marksData);

    // Create workbook and append sheets
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, syllabusSheet, "Syllabus");
    XLSX.utils.book_append_sheet(workbook, studentSheet, "Students");
    XLSX.utils.book_append_sheet(workbook, marksSheet, "Marks");

    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Data_Template.xlsx");
  };

  return (
    <div>
      <button onClick={handleDownload}>Download Data Template</button>
    </div>
  );
};

export default DownloadTemplate;
