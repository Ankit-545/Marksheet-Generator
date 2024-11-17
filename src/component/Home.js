import React from 'react';
import { Link } from 'react-router-dom';
import { useEffect , useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Sidenav from './Sidenav';
import ShowCourse from '../pages/ShowCourse'; 
import MarkSheet from '../pages/MarkSheet';
import StudentData from '../pages/StudentData';
import CourseDataForm from '../pages/CourseDataForm';
import AddSyllabus from '../pages/AddSyllabus';
import SyllabusDetails from '../pages/SyllabusDetails'; 

function Home() {
  const [selectedPage, setSelectedPage] = useState('CourseData'); // Default page

  const handleSelect = (page) => {
    setSelectedPage(page);
  };


  const [selectedFilters, setSelectedFilters] = useState({
    course: '',
    year: '',
    semester: '',
  });

  useEffect(() => {
    document.title = selectedPage;
  }, [selectedPage]);

  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Navbar selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters} />
        <div className="flex flex-1 overflow-hidden">
          <Sidenav onSelect={handleSelect} />
          <main className="flex-1 p-4">
            <Routes>
              <Route path="/CourseDataForm" element={<CourseDataForm />} />
              <Route path="/ShowCourse" element={<ShowCourse/>} />
              <Route path="/StudentData" element={<StudentData />} />
              <Route path="/MarkSheet" element={<MarkSheet />} />
            {/*<Route path="/" element={<CourseData />} />*/}  
              <Route path="/AddSyllabus" element={<AddSyllabus selectedFilters={selectedFilters}/>} />
              <Route path="/SyllabusDetails" element={<SyllabusDetails/>}/>
              <Route path="*" element={<div>Page Not Found</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default Home;
