import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import CourseDataForm from '../../Admin/Pages/Course/CourseDataForm';
import ShowCourse from '../../Admin/Pages/Course/ShowCourse';
import StudentData from '../../Admin/Pages/Student/StudentData';
import MarkSheet from '../pages/Marksheet/ViewExcelData';
import AddSyllabus from '../../Admin/Pages/Syllabus/AddSyllabus';
import SyllabusDetails from '../../Admin/Pages/Syllabus/SyllabusDetails';
import StudentDetail from '../../Admin/Pages/Student/StudentDetail';
import SyllabusDetailsPage from '../../Admin/Pages/Syllabus/SyllabusDetailsPage';
import Startpage from './Startpage';
import Login from './Login';
import AddStudent from '../../Admin/Pages/Student/AddStudent';
import ShowStudentData from '../../Admin/Pages/Student/ShowStudentData';
import StudentDetailsPage from '../../Admin/Pages/Student/StudentDetailsPage';
import ShowSyllabusData from '../../Admin/Pages/Syllabus/ShowSyllabusData';
import SubjectMarksForm from '../pages/Marksheet/SubjectMarksForm';
import ViewExcelData from '../pages/Marksheet/ViewExcelData';
import StudentProfile from '../../Admin/Pages/Student/StudentProfile';
import AdminHome from '../../Admin/Component/AdminHome';
import CreateUser from '../../Admin/Pages/User/createUser';
import HomeItem from '../pages/Home/HomeItem';
import UserProfileView from '../pages/Profile/UserProfileView';
import { UserProvider } from '../../Context/UserContext';
import UserAcess from '../../Admin/Pages/User Acess/UserAcess';
import DownloadTemplate from '../pages/Template/DownloadTemplate';
import AdminProfile from '../../Admin/Component/AdminProfile';
import ComputeMarks from '../pages/Marksheet/ComputeMarks';
import GiveAccess from '../../Admin/Pages/User Acess/GiveUser';
import ShowStudentForm from '../pages/Students/ShowStudentForm';
import ShowStudentList from '../pages/Students/ShowStudentList';
import ShowSyllabusDetails from '../pages/Syllabus/ShowSyllabusDetail';
import ShowSyllabusForm from '../pages/Syllabus/ShowSyllabusForm';
import DetailStudentImg from '../../Admin/Pages/Student/DetailStudentImg';
import Digitalsign from '../../Admin/Pages/User Acess/Digitalsign';
import Homepage from '../../Admin/Component/Homepage';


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
         <Route path="ShowStudentData" element={<ShowStudentData />} />
         <Route path="StudentDetailsPage" element={<StudentDetailsPage />} />
         <Route path="StudentProfile" element={<StudentProfile />} />
         <Route path="ShowSyllabusData" element={<ShowSyllabusData />} />
          <Route path="SyllabusDetailsPage" element={<SyllabusDetailsPage />} />
          <Route path='DetailStudentImg' element={<DetailStudentImg />} />
          <Route path='Digitalsign' element={<Digitalsign />} />
          <Route path='/admin' element={<Homepage/>}/>


        </Route>


        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* User Pages */}
        <Route path="/home" element={<Home />}>
        <Route index element={<HomeItem />} />
          <Route path="ViewExcelData" element={<ViewExcelData />} />
          <Route path="SubjectMarksForm" element={<SubjectMarksForm />} />
         
          <Route path="ShowStudentData" element={<ShowStudentData />} />
          <Route path='UserProfileView' element={<UserProfileView />} />
          <Route path='DownloadTemplate' element={<DownloadTemplate />} />
          <Route path='StudentForm' element={<ShowStudentForm />} />
          <Route path='StudentList' element={<ShowStudentList />} />
          <Route path='ShowSyllabusDetails' element={<ShowSyllabusDetails />} />
          <Route path='ShowSyllabusForm' element={<ShowSyllabusForm />} /> 
        
        </Route>
       

        {/* Error Page */}
        <Route path="*" element={<div style={{ textAlign: 'center', padding: '20px' }}>Page Not Found</div>} />
      </Routes>
    </Router>
    </UserProvider>
  );
}

export default Direction;
