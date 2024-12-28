import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import CourseDataForm from '../../Admin/Pages/Course/CourseDataForm';
import ShowCourse from '../../Admin/Pages/Course/ShowCourse';
import StudentData from '../pages/Students/StudentData';
import MarkSheet from '../pages/Marksheet/ViewExcelData';
import AddSyllabus from '../pages/Syllabus/AddSyllabus';
import SyllabusDetails from '../pages/Syllabus/SyllabusDetails';
import StudentDetail from '../pages/Students/StudentDetail';
import Startpage from './Startpage';
import Login from './Login';
import AddStudent from '../pages/Students/AddStudent';
import ShowStudentData from '../pages/Students/ShowStudentData';
import StudentDetailsPage from '../pages/Students/StudentDetailsPage';
import ShowSyllabusData from '../pages/Syllabus/ShowSyllabusData';
import SyllabusDetailsPage from '../pages/Syllabus/SyllabusDetailsPage';
import SubjectMarksForm from '../pages/Marksheet/SubjectMarksForm';
import ViewExcelData from '../pages/Marksheet/ViewExcelData';
import StudentProfile from '../pages/Students/StudentProfile';
import AdminHome from '../../Admin/Component/AdminHome';
import CreateUser from '../../Admin/Pages/User/createUser';
import HomeItem from '../pages/Home/HomeItem';
import UserProfileView from '../pages/Profile/UserProfileView';
import UserProfileEdit from '../pages/Profile/UserProfileEdit';


function Direction() {
  return (
    <Router>
      <Routes>
        {/* Start Page */}
        <Route path="/start" element={<Startpage />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Admin Pages */}
        <Route path="/admin" element={<AdminHome />}>
          <Route path="CourseDataForm" element={<CourseDataForm />} />
          <Route path="ShowCourse" element={<ShowCourse />} />
          <Route path="CreateUser" element={<CreateUser/>}/>
        </Route>

        {/* User Pages */}
        <Route path="/" element={<Home />}>
        <Route index element={<HomeItem />} />
          <Route path="ShowSyllabusData" element={<ShowSyllabusData />} />
          <Route path="SyllabusDetailsPage" element={<SyllabusDetailsPage />} />
          <Route path="StudentProfile" element={<StudentProfile />} />
          <Route path="StudentData" element={<AddStudent />} />
          <Route path="ViewExcelData" element={<ViewExcelData />} />
          <Route path="SubjectMarksForm" element={<SubjectMarksForm />} />
          <Route path="AddSyllabus" element={<AddSyllabus />} />
          <Route path="StudentDetail" element={<StudentDetail />} />
          <Route path="syllabus-details" element={<SyllabusDetails />} />
          <Route path="ShowStudentData" element={<ShowStudentData />} />
          <Route path="StudentDetailsPage" element={<StudentDetailsPage />} />
          <Route path='UserProfileView' element={<UserProfileView />} />
          <Route path='UserProfileEdit' element={<UserProfileEdit />} />
        </Route>

        {/* Error Page */}
        <Route path="*" element={<div style={{ textAlign: 'center', padding: '20px' }}>Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default Direction;
