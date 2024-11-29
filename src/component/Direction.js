import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './Home'
import CourseDataForm from '../pages/CourseDataForm'
import ShowCourse from '../pages/ShowCourse'
import StudentData from '../pages/StudentData'
import MarkSheet from '../pages/Marksheet/ViewExcelData'
import AddSyllabus from '../pages/AddSyllabus'
import SyllabusDetails from '../pages/SyllabusDetails'
import StudentDetail from '../pages/StudentDetail';
import Startpage from './Startpage';
import Login  from './Login';
import AddStudent from '../pages/AddStudent'
import ShowStudentData from '../pages/ShowStudentData'
import StudentDetailsPage from '../pages/StudentDetailsPage'
import ShowSyllabusData from '../pages/ShowSyllabusData'
import SyllabusDetailsPage from '../pages/SyllabusDetailsPage'
import SubjectMarksForm from '../pages/Marksheet/SubjectMarksForm'
import ViewExcelData from '../pages/Marksheet/ViewExcelData'

function Direction() {
  return (
    <Router>
      <Routes>
      <Route path="/start" element={<Startpage />} />
      
      {/* Route for Login page */}
      <Route path="/login" element={<Login />} />


        <Route path='/' element={<Home />}>
          <Route path="CourseDataForm" element={<CourseDataForm />} />
          <Route path="ShowSyllabusData" element={<ShowSyllabusData/>} /> 
          <Route path='SyllabusDetailsPage' element={<SyllabusDetailsPage/>}/>
          <Route path="ShowCourse" element={<ShowCourse />} />
          <Route path="StudentData" element={<AddStudent />} />
          <Route path="ViewExcelData" element={<ViewExcelData />} />
          <Route path='SubjectMarksForm' element={<SubjectMarksForm/>}/>    
          <Route path="AddSyllabus" element={<AddSyllabus />} />
          <Route path="StudentDetail" element={<StudentDetail/>}/>
          <Route path="syllabus-details" element={<SyllabusDetails />} />
          <Route path="ShowStudentData" element={<ShowStudentData/>} />
          <Route path="StudentDetailsPage" element={<StudentDetailsPage/>} />
          <Route path="*" element={<div>Page Not Found</div>} />
        </Route>
      </Routes>
    </Router>
  )
}

export default Direction