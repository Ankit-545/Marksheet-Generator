import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import CourseDataForm from '../../Admin/Pages/Course/CourseDataForm';
import ShowCourse from '../../Admin/Pages/Course/ShowCourse';
import StudentData from '../pages/Students/StudentData';
import MarkSheet from '../pages/Marksheet/ViewExcelData';
import AddSyllabus from '../../Admin/Pages/Syllabus/AddSyllabus';
import SyllabusDetails from '../../Admin/Pages/Syllabus/SyllabusDetails';
import StudentDetail from '../../Admin/Pages/Student/StudentDetail';
import Startpage from './Startpage';
import Login from './Login';
import AddStudent from '../../Admin/Pages/Student/AddStudent';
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
import { UserProvider } from '../../Context/UserContext';
import UserAcess from '../../Admin/Pages/User Acess/UserAcess';
import DownloadTemplate from '../pages/Template/DownloadTemplate';
import AdminProfile from '../../Admin/Component/AdminProfile';
import ComputeMarks from '../pages/Marksheet/ComputeMarks';
import ATKT from '../pages/Marksheet/ATKT';
import GiveAccess from '../../Admin/Pages/User Acess/GiveUser';


function Direction() {
  return (
    <UserProvider>
    <Router>
      <Routes>
        {/* Start Page */}
        <Route path="/" element={<Startpage />} />

          {/* Admin Pages */}
          <Route path="/admin" element={<AdminHome />}>
          <Route path='AdminProfile' element={<AdminProfile/>}/>
          <Route path="CourseDataForm" element={<CourseDataForm />} />
          <Route path="ShowCourse" element={<ShowCourse />} />
          <Route path="CreateUser" element={<CreateUser/>}/>
          <Route path='UserAcess' element={<UserAcess/>}/>
          <Route path="StudentData" element={<AddStudent />} />
          <Route path="StudentDetail" element={<StudentDetail />} />
          <Route path="AddSyllabus" element={<AddSyllabus />} />
         <Route path="syllabus-details" element={<SyllabusDetails />} />
         <Route path="GiveAccess" element={<GiveAccess/>} />
         <Route path='ComputeMarks' element={<ComputeMarks />} />
        </Route>


        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* User Pages */}
        <Route path="/home" element={<Home />}>
        <Route index element={<HomeItem />} />
          <Route path="ShowSyllabusData" element={<ShowSyllabusData />} />
          <Route path="SyllabusDetailsPage" element={<SyllabusDetailsPage />} />
          <Route path="StudentProfile" element={<StudentProfile />} />
        
          <Route path="ViewExcelData" element={<ViewExcelData />} />
          <Route path="SubjectMarksForm" element={<SubjectMarksForm />} />
         
          <Route path="ShowStudentData" element={<ShowStudentData />} />
          <Route path="StudentDetailsPage" element={<StudentDetailsPage />} />
          <Route path='UserProfileView' element={<UserProfileView />} />
          <Route path='DownloadTemplate' element={<DownloadTemplate />} />
          
          <Route  path='ATKT' element={<ATKT />} />
        </Route>
       

        {/* Error Page */}
        <Route path="*" element={<div style={{ textAlign: 'center', padding: '20px' }}>Page Not Found</div>} />
      </Routes>
    </Router>
    </UserProvider>
  );
}

export default Direction;
