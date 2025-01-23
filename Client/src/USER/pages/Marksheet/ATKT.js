import React, { useState } from "react";
import * as XLSX from "xlsx";

function ATKT() {
  // Dummy data
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", subject: "Maths", subjectId: "M101", course: "B.Sc", year: "2023", semester: "1", applied: false },
    { id: 2, name: "Jane Smith", subject: "Physics", subjectId: "P102", course: "B.Sc", year: "2023", semester: "2", applied: false },
    { id: 3, name: "Michael Brown", subject: "Chemistry", subjectId: "C103", course: "B.Sc", year: "2023", semester: "1", applied: false },
    { id: 4, name: "Emily Davis", subject: "Biology", subjectId: "B104", course: "B.Sc", year: "2023", semester: "2", applied: false },
    { id: 5, name: "Chris Wilson", subject: "History", subjectId: "H105", course: "B.A", year: "2023", semester: "1", applied: false },
    { id: 6, name: "Sarah Johnson", subject: "Economics", subjectId: "E106", course: "B.A", year: "2023", semester: "2", applied: false },
    { id: 7, name: "David Lee", subject: "Political Science", subjectId: "P107", course: "B.A", year: "2023", semester: "1", applied: false },
    { id: 8, name: "Anna Taylor", subject: "English", subjectId: "E108", course: "B.A", year: "2023", semester: "2", applied: false },
    { id: 9, name: "Mark White", subject: "Computer Science", subjectId: "CS109", course: "B.Sc", year: "2023", semester: "1", applied: false },
    { id: 10, name: "Sophia Harris", subject: "Statistics", subjectId: "S110", course: "B.Sc", year: "2023", semester: "2", applied: false },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  // Handle checkbox change
  const handleCheckboxChange = (id) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, applied: !student.applied } : student
      )
    );
  };

  // Filter students based on search term
  const filteredStudents = students.filter((student) =>
    [student.name, student.subject, student.course, student.year]
      .some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Export data to Excel
  const exportToExcel = () => {
    const data = filteredStudents.map(({ id, name, subject, subjectId, course, year, semester, applied }) => ({
      ID: id,
      Name: name,
      Subject: subject,
      "Subject ID": subjectId,
      "Course Name": course,
      Year: year,
      Semester: semester,
      "Applied for ATKT": applied ? "Yes" : "No",
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "ATKT Data");
    XLSX.writeFile(workbook, "ATKT_Data.xlsx");
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">ATKT Management</h2>

      {/* Search bar and student count in a single row */}
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search by Name, Subject, Course, or Year"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow mr-4 p-3 border rounded-md"
        />
        <div className="text-gray-700">

          <p>total student: <strong>{filteredStudents.length}</strong></p>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Name</th>
              <th className="border border-gray-300 px-4 py-2">Subject</th>
              <th className="border border-gray-300 px-4 py-2">Subject ID</th>
              <th className="border border-gray-300 px-4 py-2">Course Name</th>
              <th className="border border-gray-300 px-4 py-2">Year</th>
              <th className="border border-gray-300 px-4 py-2">Semester</th>
              <th className="border border-gray-300 px-4 py-2">Applied for ATKT</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td className="border border-gray-300 px-4 py-2">{student.id}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.subject}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.subjectId}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.course}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.year}</td>
                  <td className="border border-gray-300 px-4 py-2">{student.semester}</td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <input
                      type="checkbox"
                      checked={student.applied}
                      onChange={() => handleCheckboxChange(student.id)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-4">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="mt-6 text-center">
          <button
            onClick={exportToExcel}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
          >
            Export to Excel
          </button>
        </div>
      </div>
    </div>
  );
}

export default ATKT;
